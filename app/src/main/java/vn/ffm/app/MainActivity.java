package vn.ffm.app;

import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import com.arthenica.ffmpegkit.*;
import org.json.*;
import java.io.*;
import java.util.ArrayList;
import android.view.WindowManager;

public class MainActivity extends Activity {
    private ValueCallback<Uri[]> pending;
    private WebView web;
    private Uri input;
    private volatile boolean busy;
    private volatile File temp;
    private String destination;
    private final int saveRequest = 2;

    private boolean canRetry;
    private volatile Session running;
    private volatile boolean cancelled;
    private volatile Monitor monitor;

    // One monitor per export. Throttle native callbacks before crossing into WebView.
    private final class Monitor {
        final StringBuilder recent = new StringBuilder();
        final java.util.Timer timer = new java.util.Timer(true);
        volatile Statistics stats;
        volatile long saved = -1;
        volatile String command = "";
        volatile boolean closed;

        void start() {
            timer.schedule(new java.util.TimerTask(){
                @Override public void run() {
                    if (closed) return;
                    Session active=running;
                    if(cancelled && active!=null)active.cancel();
                    publish();
                }
            },0,500);
        }
        synchronized void log(com.arthenica.ffmpegkit.Log entry) {
            if(closed) return;
            recent.append(entry.getMessage());
            if(recent.length()>12000)recent.delete(0,recent.length()-12000);
        }
        synchronized void publish() {
            if(closed)return;
            try {
                JSONObject data=new JSONObject();
                data.put("command",command);
                data.put("free",getCacheDir().getUsableSpace());
                File output=temp;
                data.put("bytes",output==null?0:output.length());
                data.put("saved",saved);
                data.put("lines",recent.toString());
                Statistics st=stats;
                if(st!=null){
                    data.put("frames",st.getVideoFrameNumber());
                    data.put("ms",(long)st.getTime());
                    data.put("fps",Float.isFinite(st.getVideoFps())?st.getVideoFps():0);
                    data.put("speed",Double.isFinite(st.getSpeed())?st.getSpeed():0);
                    data.put("muxBytes",st.getSize());
                }
                String js="jobProgress("+data.toString()+")";
                runOnUiThread(()->{
                    if(!isDestroyed() && monitor==this && busy)web.evaluateJavascript(js,null);
                });
            } catch(JSONException ignored) {}
        }
        synchronized void close(){
            closed=true;
            timer.cancel();
        }
    }

    private void report(String status, String detail) {
        runOnUiThread(() -> {
            if (isDestroyed()) return;
            if (!status.equals("saving") && !status.equals("choose")) {
                busy = false;
                running=null;
                if(monitor!=null)monitor.close();
                getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
            canRetry=status.equals("retry");
            web.evaluateJavascript("completeJob("+JSONObject.quote(status)+","+JSONObject.quote(detail==null?"":detail)+")",null);
        });
    }
    private void clean() {
        File output=temp;
        temp=null;
        if(output!=null)output.delete();
    }
    private void process(Uri source,String json,boolean probe) {
        Monitor live=monitor;
        try {
            live.start();
            String read = FFmpegKitConfig.getSafParameterForRead(this,source);
            if (probe) {
                FFprobeSession session = FFprobeSession.create(new String[]{
                    "-v","error","-show_streams","-show_format","-of","json",read},null,live::log);
                running=session;
                live.command="ffprobe "+session.getCommand();
                live.publish();
                if(cancelled){report("cancel","");return;}
                FFmpegKitConfig.ffprobeExecute(session);
                running=null;
                report(cancelled?"cancel":ReturnCode.isSuccess(session.getReturnCode())?"info":"error", session.getOutput());
                return;
            }
            JSONArray tokens=new JSONArray(json);
            ArrayList<String> args=new ArrayList<>();
            java.util.Collections.addAll(args,"-hide_banner","-loglevel","info","-stats","-stats_period","0.5","-y");
            for(int i=0;i<tokens.length();i++){
                String arg=tokens.getString(i);
                args.add(arg);
                if(arg.equals("-i")) args.add(read);
            }
            String suffix=destination.substring(destination.lastIndexOf('.'));
            temp=File.createTempFile("ffm-",suffix,getCacheDir());
            args.add(temp.getAbsolutePath());
            FFmpegSession session=FFmpegSession.create(args.toArray(new String[0]),null,live::log,st->live.stats=st);
            running=session;
            live.command="ffmpeg "+session.getCommand();
            live.publish();
            if(!cancelled)FFmpegKitConfig.ffmpegExecute(session);
            running=null;
            String logs=session.getAllLogsAsString(1000);
            live.publish();
            if(cancelled || !ReturnCode.isSuccess(session.getReturnCode())){
                boolean stopped=cancelled||ReturnCode.isCancel(session.getReturnCode());
                String error=session.getFailStackTrace();
                if(error==null)error=logs.substring(Math.max(0,logs.length()-1500));
                clean();
                report(stopped?"cancel":"error",stopped?"":error);
                return;
            }
            live.timer.cancel();
            runOnUiThread(()->{
                if(isDestroyed()||cancelled){clean();report("cancel","");return;}
                chooseDestination();
            });
        }catch(Exception | LinkageError e){clean();report("error",e.toString());}
    }
    private void chooseDestination(){
        if(temp==null||!temp.isFile()){report("error","Temporary file unavailable");return;}
        canRetry=false;
        busy=true;
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        try {
            String ext=destination.substring(destination.lastIndexOf('.')+1);
            String mime=MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
            report("choose",destination);
            Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE).setType(mime==null?"application/octet-stream":mime)
                .putExtra(Intent.EXTRA_TITLE,destination);
            startActivityForResult(save,saveRequest);
        }catch(Exception e){report("retry",e.toString());}
    }
    private void saveFile(Uri target){
        String status="done", detail=destination+" · "+android.text.format.Formatter.formatFileSize(this,temp.length());
        Monitor live=monitor;
        live.saved=0;
        live.publish();
        long last=android.os.SystemClock.elapsedRealtime();
        try(InputStream in=new FileInputStream(temp);
            OutputStream out=getContentResolver().openOutputStream(target,"wt")){
            if(out==null)throw new IOException("Cannot open output");
            byte[] buf=new byte[262144];
            int n;
            while((n=in.read(buf))!=-1){
                out.write(buf,0,n);
                live.saved+=n;
                long now=android.os.SystemClock.elapsedRealtime();
                if(now-last>=350){live.publish();last=now;}
            }
            out.flush();
            live.publish();
        }catch(Exception e){status="retry";detail=e.toString();}
        if(!"retry".equals(status)||isDestroyed())clean();
        report(status,detail);
    }
    @Override protected void onDestroy(){
        cancelled=true;
        Session active=running;
        if(active!=null)active.cancel();
        if(monitor!=null)monitor.close();
        if(canRetry)clean();
        super.onDestroy();
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xff111217);
        setContentView(web);
        web.setOnApplyWindowInsetsListener((v,i) -> {
            v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),
                i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
            return i;
        });
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){ return true; }
        });
        web.addJavascriptInterface(new Object(){
            @JavascriptInterface public void retrySave(){
                runOnUiThread(()->{if(canRetry&&!busy)chooseDestination();});
            }
            @JavascriptInterface public void discard(){
                runOnUiThread(()->{
                    if(!canRetry||busy)return;
                    canRetry=false;
                    clean();
                    if(monitor!=null)monitor.close();
                });
            }
            @JavascriptInterface public void processFile(String args,String name,boolean probe){
                runOnUiThread(()->{
                    if(busy||canRetry)return;
                    if(input==null||!name.matches("[^/]+[.](mp4|mkv|webm|mp3|wav|m4a|mka|flac)")){
                        report("error","Invalid input or output");return;
                    }
                    busy=true;
                    cancelled=false;
                    monitor=new Monitor();
                    destination=name;
                    Uri source=input;
                    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    new Thread(()->process(source,args,probe)).start();
                });
            }
            @JavascriptInterface public void cancelJob(){if(busy){cancelled=true;Session active=running;if(active!=null)active.cancel();}}
            @JavascriptInterface public String language(){ return getPreferences(MODE_PRIVATE).getString("language",""); }
            @JavascriptInterface public void saveLanguage(String code){ getPreferences(MODE_PRIVATE).edit().putString("language",code).apply(); }
            @JavascriptInterface public void copy(String value){
                runOnUiThread(() -> {
                    getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("FFmpeg",value));
                });
            }
        },"Android");
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams p){
                if(pending!=null) pending.onReceiveValue(null);
                pending=cb;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"audio/*","video/*"});
                try { startActivityForResult(intent,1); }
                catch(ActivityNotFoundException e){ pending=null; return false; }
                return true;
            }
        });
        web.loadUrl("file:///android_asset/index.html");
    }
    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request==saveRequest){
            Uri target=result==RESULT_OK && data!=null ? data.getData() : null;
            if(temp==null){report("cancel","");return;}
            if(target==null||target.equals(input)||!"content".equals(target.getScheme())){
                report("retry",destination);
                return;
            }
            report("saving","");
            new Thread(()->saveFile(target)).start();
            return;
        }
        if(request==1 && pending!=null){
            Uri u = result==RESULT_OK && data!=null ? data.getData() : null;
            if(u!=null && "content".equals(u.getScheme()))input=u;
            pending.onReceiveValue(u!=null && "content".equals(u.getScheme()) ? new Uri[]{u} : null);
            pending=null;
        }
    }
}
