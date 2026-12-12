const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('nav button')];
const formats=['MP4','MKV','WebM','MP3','M4A','WAV','FLAC','MKA'];
const original='Giữ nguyên',off='Tắt';
const videos={MP4:['mpeg4','libx264','libx265','copy'],MKV:['mpeg4','libx264','libx265','libvpx-vp9','ffv1','copy'],WebM:['libvpx-vp9','copy']};
const audios={MKA:['copy','aac','libopus','flac'],MP4:['aac','copy',off],MKV:['aac','libopus','flac','copy',off],WebM:['libopus','copy',off],MP3:['libmp3lame'],WAV:['pcm_s16le'],M4A:['aac'],FLAC:['flac']};
const rotations={'90°':'transpose=1','180°':'hflip,vflip','270°':'transpose=2'};
const effects={'Đen trắng':'hue=s=0','Lật ngang':'hflip','Khử nhiễu':'hqdn3d'};
let file, tab=0, tool='auto', state, initial='';
const defaults=()=>({format:'MP4',video:'libx264',audio:'aac',preset:'medium',crf:23,amount:40,manualQuality:false,
  vstream:0,astream:0,fps:original,width:original,height:'',linked:true,anchor:'width',rotate:off,effect:off,rate:'192k',
  channels:original,hz:original,volume:100,start:0,length:'',folder:'/sdcard/Download'});
function resetOriginal(){
  const sound=file&&isAudio(file);
  state={...defaults(),folder:state?state.folder:defaults().folder,
    format:sound?'MKA':'MKV',video:'copy',audio:'copy'};
  tab=sound?1:0;
  draw();
}
function choices(values,value){
  return values.map(v=>'<option value="'+v+'" '+(v==value?'selected':'')+'>'+t(v)+'</option>').join('');
}
function select(key,title,values){
  return '<label>'+t(title)+'<select id="'+key+'">'+choices(values,state[key])+'</select></label>';
}
function field(key,title,placeholder=''){
  return '<label>'+t(title)+'<input type="number" min="0" step="any" placeholder="'+t(placeholder)+'" id="'+key+'"></label>';
}
function slider(key,label,min,max){
  return '<div class="range"><label for="'+key+'">'+t(label)+'</label><input id="'+key+'" type="range" min="'+min+'" max="'+max+'"><b id="value">'+state[key]+'</b></div>';
}
function draw(){
  const s=state, video=videos[s.format], audio=audios[s.format];
  drawTask();

  tabs.forEach((b,i)=>{b.disabled=(!video && (i===0||i===2));b.setAttribute('aria-pressed',i===tab)});
  let html='';
  if(tab===0){
    html=select('video','Codec · -c:v',video)+select('vstream','Luồng video',[0,1,2,3]);
    if(s.video==='ffv1')html+='<small class="wide">FFV1 · '+t('Lưu hình ảnh sau khi chỉnh sửa mà không nén mất chi tiết.')+'</small>';
    else if(s.video!=='copy'){
      if(!['libvpx-vp9','mpeg4'].includes(s.video))html+=select('preset','-preset',['ultrafast','veryfast','fast','medium','slow','veryslow']);
      html+=select('fps','FPS',[original,24,25,30,50,60])+slider('crf',s.video==='mpeg4'?'Q · -q:v':'CRF',0,51);
    }else html+='<small class="wide">'+t('Giữ codec tương thích với định dạng đích.')+'</small>';
  }else if(tab===1){
    html=select('audio','Codec · -c:a',audio);
    if(s.audio!==off)html+=select('astream','Luồng âm thanh',[0,1,2,3,4,5,6,7]);
    if(![off,'copy'].includes(s.audio)){
      if(!['pcm_s16le','flac'].includes(s.audio))html+=select('rate','Bitrate',['96k','128k','160k','192k','256k','320k']);
      html+=select('channels','Kênh',[original,1,2])+select('hz','Hz',s.audio==='libopus'?[original,48000]:[original,44100,48000])+slider('volume','Âm lượng',0,200);
    }
  }else if(tab===2){
    html=s.video==='copy'?'<small class="wide">'+t('Chọn codec để áp dụng bộ lọc.')+'</small>':
      select('rotate','Xoay',[off,...Object.keys(rotations)])+select('width','Chiều rộng',[original,3840,1920,1280,1080,854,640,480])+
      select('effect','Hiệu ứng',[off,...Object.keys(effects)])+select('fps','FPS',[original,24,25,30,50,60]);
  }else{
    html=field('start','Bắt đầu (giây)')+field('length','Thời lượng (giây)','Đến hết');
    if(s.video==='copy'&&video)html+='<small class="wide">'+t('Cắt khi chép luồng có thể lệch đến khung hình khóa.')+'</small>';
  }
  $('options').innerHTML=html;
  for(const id of ['width','simple-width']){
    const menu=$(id);
    if(!menu||s.width===original)continue;
    if(s.anchor==='height'||!s.linked||![...menu.options].some(o=>o.value===String(s.width))){
      menu.add(new Option(t('Kích thước tùy chỉnh'),'custom',true,true));
      menu.options[menu.selectedIndex].disabled=true;
    }
  }
  $('options').querySelectorAll('input').forEach(el=>el.value=s[el.id]);
  render();
}
function quote(s){return "'"+s.split("'").join("'\\''")+"'";}
function build(native=false){
  const encode=value=>native?value:quote(value);
  const s=state, v=videos[s.format], name=file?file.name:'input.mp4';
  const out=$('out').value.trim(),dest=out+'.'+s.format.toLowerCase();
  const folder=s.folder.trim().replace(/\/+$/,'')+'/';
  if(!native&&(!folder.startsWith('/')||/[\x00-\x1f]/.test(folder)||/[\/\\\x00-\x1f]/.test(name)))throw 'Kiểm tra đường dẫn và thông số.';
  const input=quote(folder+name);
  if(tool==='probe')return ['ffprobe','-v','error','-show_streams','-show_format','-of','json',input];
  if(!out||/[\/\\\x00-\x1f]/.test(out))throw 'Kiểm tra lại tên tệp.';
  if(dest.toLowerCase()===name.toLowerCase())throw 'Tên đầu ra trùng tệp gốc.';
  if(s.start===''||!(+s.start>=0)||s.length!==''&&!(+s.length>0))throw 'Điểm bắt đầu phải từ 0 và thời lượng phải lớn hơn 0.';
  if(duration&&(+s.start>=duration||+s.start+(+s.length)>duration+0.001))throw 'Kiểm tra đường dẫn và thông số.';
  const args=native?[]:['ffmpeg','-n'];
  // Input seeking keeps the preceding keyframe for stream copy. With
  // re-encoded video, trim after decoding to align copied audio packets.
  const keyframeCut=v&&s.video==='copy';
  if(+s.start&&keyframeCut)args.push('-ss',String(+s.start));
  args.push('-i');
  if(!native)args.push(input);
  if(+s.start&&!keyframeCut)args.push('-ss',String(+s.start));
  if(s.length!=='')args.push('-t',String(+s.length));
  if(v){
    args.push('-map','0:v:'+s.vstream,'-c:v',s.video);
    if(s.video!=='copy'){
      if(s.video==='ffv1')args.push('-level','3','-pix_fmt','+','-fps_mode','passthrough');
      else if(isStandard()&&!s.manualQuality){
        args.push('-b:v',rates().kbps+'k');
        if(s.video==='libvpx-vp9')args.push('-deadline','good','-cpu-used','4');
      }
      else if(s.video==='mpeg4')args.push('-q:v',String(Math.max(1,Math.round(s.crf/3))));
      else {
      args.push('-crf',String(s.crf));
      if(s.video==='libvpx-vp9')args.push('-b:v','0');
      else args.push('-preset',s.preset);
      }
      const filters=[rotations[s.rotate],scaleFilter(),effects[s.effect],s.fps!==original&&'fps='+s.fps].filter(Boolean);
      if(filters.length)args.push('-vf',encode(filters.join(',')));
    }
  }else args.push('-vn');
  if(s.audio===off)args.push('-an');
  else{
    const map='0:a:'+s.astream;
    args.push('-map',v&&+s.astream===0?encode(map+'?'):map,'-c:a',s.audio);
    if(s.audio!=='copy'){
      if(!['flac','pcm_s16le'].includes(s.audio))args.push('-b:a',s.rate);
      if(s.channels!==original)args.push('-ac',s.channels);
      if(s.hz!==original)args.push('-ar',s.hz);
      if(+s.volume!==100)args.push('-af','volume='+(s.volume/100));
    }
  }
  return native?args:args.concat(quote(folder+dest));
}
function render(){
  syncSimple();
  const s=state,editing=tool==='edit';
  $('vtag').textContent=videos[s.format]?'V:'+s.vstream+' '+s.video.replace('lib',''):'-vn';
  $('atag').textContent=s.audio===off?'-an':'A:'+s.astream+' '+s.audio.replace('lib','');
  $('ext').textContent=s.format;
  const descriptions={
    ffv1:'Lưu hình ảnh sau khi chỉnh sửa mà không nén mất chi tiết.',
    'libvpx-vp9':'Nén video cho web, thường cần nhiều thời gian.',
    libx264:'Video H.264 dễ phát trên nhiều thiết bị. Chỉ dùng cho lệnh sao chép.',
    libx265:'Video H.265 thường tiết kiệm dung lượng. Chỉ dùng cho lệnh sao chép.',
    mpeg4:'Nén video nhanh để xuất tệp nhỏ hơn.',
    copy:'Sao chép hình và tiếng mà không nén lại. Điểm cắt có thể sớm hơn vị trí bạn chọn.'
  };
  $('insight').textContent=tool==='probe'?'FFprobe · '+t('Xem độ phân giải, thời lượng và các bản âm thanh. Tệp gốc không thay đổi.'):editing?t('Lệnh tự sửa chỉ có thể sao chép.'):videos[s.format]?s.video+' · '+t(descriptions[s.video]):'';
  $('manual').hidden=!editing;
  $('result').hidden=editing;
  document.querySelector('main').hidden=editing;
  $('advanced').hidden=editing;
  for(const k of ['auto','probe','edit'])$(k).setAttribute('aria-pressed',tool===k);
  $('export').disabled=true;
  $('export').hidden=editing;
  $('export').textContent=t(tool==='probe'?'Phân tích tệp':'Xuất tệp');
  $('copy').disabled=true;
  $('note').textContent=t(editing?'Lệnh tự sửa chỉ có thể sao chép.':file?'Xử lý trên thiết bị':'Chọn tệp để bắt đầu.');
  if(editing){$('copy').disabled=!$('manual').value.trim();return;}
  $('result').textContent='';
  try{
    const command=build();
    command.forEach((token,i)=>{
      const el=document.createElement(!i?'strong':token.startsWith('-')?'em':token.startsWith("'")?'span':'code');
      if(el.tagName==='CODE')el.style.color='inherit';
      el.textContent=(i?' ':'')+token;
      $('result').appendChild(el);
    });
    $('copy').disabled=!file;
    const external=tool==='auto'&&videos[s.format]&&['libx264','libx265'].includes(s.video);
    if(external)$('note').textContent=t('Codec này chỉ dùng khi sao chép lệnh.');
    $('export').disabled=!file||!!external;
  }catch(error){$('note').textContent=t(String(error));}
}
function changeTool(next){
  if(tool===next)return;
  if(tool==='edit'&&initial!==$('manual').value&&!confirm(t('Đổi chế độ sẽ bỏ chỉnh sửa. Tiếp tục?')))return;
  if(next==='edit')initial=$('manual').value=$('result').textContent;
  tool=next;
  render();
}
for(const k of ['auto','probe','edit'])$(k).onclick=()=>changeTool(k);
$('manual').oninput=render;
$('out').oninput=render;
$('folder').oninput=e=>{state.folder=e.target.value;render()};

tabs.forEach((button,i)=>button.onclick=()=>{tab=i;draw()});
$('format').onchange=e=>{
  const fmt=e.target.value;
  delete state.beforeEdit;
  if(videos[state.format]&&!videos[fmt])videoBackup={...state};
  state.format=fmt;
  if(fmt==='MKA')state.audio='copy';
  const v=videos[fmt];
  if(!v)tab=1;
  else if(!v.includes(state.video))state.video=v[0];
  if(!audios[fmt].includes(state.audio))state.audio=audios[fmt][0];
  if(task!=='remux'&&videos[fmt]&&state.video==='copy'&&fmt!=='MKV'){
    state.video=videos[fmt][0];
    if(state.audio!==off)state.audio=audios[fmt][0];
  }
  if(state.audio==='libopus')state.hz=original;
  state.manualQuality=false;
  draw();
};
$('options').oninput=e=>{
  const el=e.target;
  if(el.id==='video'&&el.value==='copy'&&hasFilters()&&!confirm(t('Chọn Giữ gốc sẽ bỏ bộ lọc hình ảnh. Tiếp tục?'))){draw();return;}
  if(el.id==='video'){
    delete state.beforeEdit;
    state.manualQuality=false;
  }
  if(el.id==='crf')state.manualQuality=true;
  state[el.id]=el.value;
  if(['audio','video'].includes(el.id)&&isStandard()&&['flac','copy'].includes(state.audio))state.manualQuality=true;
  if(el.id==='width'){
    const width=el.value;
    clearSize();
    state.width=width;
  }
  if(el.id==='video'&&el.value==='copy'){
    clearSize();
    Object.assign(state,{rotate:off,effect:off,fps:original});
  }
  if(el.id==='audio'&&el.value==='libopus')state.hz=original;
  if(el.tagName==='SELECT')draw();
  else{
    if(el.type==='range')$('value').textContent=el.value;
    render();
  }
};
function isAudio(f){
  return f.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|flac|opus|ogg|mka)$/i.test(f.name);
}
$('file').onchange=e=>{
  const f=e.target.files[0];
  if(!f)return;
  task='';videoBackup=null;
  const previous=file;
  file=f;
  $('name').textContent=f.name;
  $('info').textContent=(f.size/1048576).toFixed(2)+' MB · '+(f.type||'media');
  preview(f);
  if(previous){
    $('out').value='ffm_export';
    player.muted=false;
    tool='auto';
    $('outputMode').open=false;
  }
  if(previous||isAudio(f))resetOriginal();
  else draw();
};
$('copy').onclick=async()=>{
  const value=tool==='edit'?$('manual').value:$('result').textContent;
  try{
    if(window.Android)Android.copy(value);
    else await navigator.clipboard.writeText(value);
    $('note').textContent=t('Đã sao chép lệnh');
  }catch{$('note').textContent=t('Nhấn giữ lệnh để sao chép thủ công');}
};
$('help').onclick=()=>document.querySelector('dialog').showModal();
const labels=[];
document.querySelectorAll('[data-t],dialog b,dialog li,dialog button').forEach(el=>{
  for(const node of el.childNodes)if(node.nodeType===3)labels.push([node,node.data]);
});
const accessible=[...document.querySelectorAll('[aria-label]')].map(el=>[el,el.getAttribute('aria-label')]);
function changeLanguage(code){
  language=Math.max(0,locales.indexOf(code));
  document.documentElement.lang=$('language').value=locales[language];
  labels.forEach(([node,key])=>node.data=t(key));
  accessible.forEach(([el,key])=>el.setAttribute('aria-label',t(key)));
  if(!file){
    $('name').textContent=t('Chọn video hoặc âm thanh');
    $('info').textContent=t('Chọn tệp trên thiết bị');
  }
  draw();
}
$('language').onchange=()=>{
  const code=$('language').value;
  changeLanguage(code);
  if(window.Android)Android.saveLanguage(code);
  else try{localStorage.setItem('language',code);}catch{}
};
const player=$('player');
let sourceURL='',duration=0;
const round=n=>Math.round(n*1000)/1000;
function clock(seconds){
  const ms=Math.round(seconds*1000);
  return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0');
}
function preview(f){
  duration=0;
  player.pause();
  if(sourceURL)URL.revokeObjectURL(sourceURL);
  sourceURL=URL.createObjectURL(f);
  document.body.classList.add('loaded');
  $('stage').hidden=false;
  $('stage').classList.toggle('sound',isAudio(f));
  $('unsupported').hidden=true;
  $('screen').hidden=false;
  player.hidden=false;
  player.src=sourceURL;
  player.load();
}
player.onloadedmetadata=()=>{
  duration=Number.isFinite(player.duration)?round(player.duration):0;
  if(!isAudio(file)&&player.videoWidth&&duration>0)player.currentTime=Math.min(.08,duration/2);
  render();
};
player.onerror=()=>{
  $('unsupported').hidden=false;
  player.hidden=true;
  $('screen').hidden=true;
  duration=0;
  syncSimple();
};
const widthBox=$('customWidth'), heightBox=$('customHeight');
const invalidSize='Nhập số chẵn từ 2 đến 16384 px.';
function sourceSize(){
  const pair=[player.videoWidth,player.videoHeight];
  return ['90°','270°'].includes(state.rotate)?pair.reverse():pair;
}
function dimensions(){
  const [w,h]=sourceSize();
  if(state.width===original)return [w,h];
  const even=n=>Math.max(2,Math.round(n/2)*2);
  if(!state.linked)return [+state.width,+state.height];
  if(state.anchor==='height')return [w&&h?even(+state.height*w/h):0,+state.height];
  const x=state.limitWidth&&w?Math.min(w,+state.width):+state.width;
  return [x,w&&h?even(x*h/w):0];
}
function sizeValid(){
  if(state.width===original)return true;
  const [w,h]=dimensions();
  const valid=n=>Number.isInteger(n)&&n>=2&&n<=16384&&n%2===0;
  if(state.linked&&!player.videoWidth)return valid(state.anchor==='height'?h:w);
  return valid(w)&&valid(h);
}
function scaleFilter(){
  if(state.width===original)return '';
  if(!sizeValid())throw invalidSize;
  if(state.limitWidth)return 'scale=min(iw\\,'+state.width+'):-2';
  if(state.linked)return state.anchor==='height'?'scale=-2:'+state.height:'scale='+state.width+':-2';
  return 'scale='+state.width+':'+state.height+',setsar=1';
}
function syncSize(){
  const [w,h]=dimensions(),[sw,sh]=sourceSize();
  $('resize').hidden=task!=='videoSettings'||!videos[state.format];
  $('lockRatio').checked=state.linked;
  for(const [box,value] of [[widthBox,w],[heightBox,h]]){
    box.placeholder=t('Tự động');
    const next=value?String(value):'';
    if(box!==document.activeElement&&box.value!==next)box.value=next;
  }
  const warnings=[];
  if(!sizeValid())warnings.push(t(invalidSize));
  else{
    if(!state.linked)warnings.push(t('Hình có thể bị kéo giãn nếu đổi tỷ lệ.'));
    if(sw&&sh&&w&&h&&(w<sw||h<sh))warnings.push(t('Thu nhỏ sẽ làm mất chi tiết dù lưu không mất chất lượng.'));
  }
  $('sizeHint').textContent=warnings.join(' ');
  $('done').disabled=!$('resize').hidden&&!sizeValid();
}
function enableEdits(){
  if(state.video!=='copy')return;
  state.beforeEdit=state.format;
  state.format='MKV';
  state.video='ffv1';
  if(!audios.MKV.includes(state.audio))state.audio='aac';
}
function setSize(box){
  enableEdits();
  state.limitWidth=false;
  state.anchor=box===heightBox?'height':'width';
  state.width=widthBox.value;
  state.height=heightBox.value;
  draw();
}
for(const box of [widthBox,heightBox])box.oninput=()=>setSize(box);
$('lockRatio').onchange=e=>{
  state.linked=e.target.checked;
  if(state.width===original){syncSize();return;}
  setSize(state.anchor==='height'?heightBox:widthBox);
};
function clearSize(){
  Object.assign(state,{width:original,height:'',linked:true,anchor:'width',limitWidth:false});
}
$('resetSize').onclick=()=>{
  clearSize();
  if(state.beforeEdit&&state.video==='ffv1'&&!hasFilters()&&audios[state.beforeEdit].includes(state.audio)){
    state.video='copy';
    state.format=state.beforeEdit;
    delete state.beforeEdit;
  }
  draw();
};
// Transform only the picture. Playback controls stay upright.
function paintPreview(){
  const frame=$('screen'),s=state;
  const editing=videos[s.format]&&s.video!=='copy';
  const angle=editing?parseInt(s.rotate)||0:0;
  const side=angle%180!==0;
  player.style.width=(side?frame.clientHeight:frame.clientWidth)+'px';
  player.style.height=(side?frame.clientWidth:frame.clientHeight)+'px';
  player.style.transform='translate(-50%, -50%) '+(editing&&s.effect==='Lật ngang'?'scaleX(-1) ':'')+'rotate('+angle+'deg)';
  player.style.filter=editing&&s.effect==='Đen trắng'?'grayscale(1)':'none';
  $('upright').disabled=!angle;
  $('upright').textContent=angle?(angle===270?'↶ 90°':angle===90?'↷ 90°':'180°')+' · '+t('Đặt lại'):t('Đặt lại');
  $('rotator').hidden=!file||isAudio(file)||!videos[s.format]||player.hidden;
  $('playbar').hidden=player.hidden;
  $('seek').max=duration||1;
  $('seek').disabled=!duration;
  playbackStatus();
}
function playbackStatus(){
  $('play').textContent=player.paused?'▶':'Ⅱ';
  $('play').setAttribute('aria-label',t(player.paused?'Phát':'Tạm dừng'));
  $('sound').textContent=player.muted?'♩×':'♫';
  $('sound').setAttribute('aria-label',t(player.muted?'Bật âm xem trước':'Tắt âm xem trước'));
  $('seek').value=player.currentTime||0;
  $('time').textContent=clock(player.currentTime||0).split('.')[0]+' / '+clock(duration).split('.')[0];
}
$('play').onclick=player.onclick=()=>{if(player.paused)player.play().catch(()=>{});else player.pause()};
$('seek').oninput=e=>{player.currentTime=Number(e.target.value);playbackStatus()};
$('sound').onclick=()=>{player.muted=!player.muted;playbackStatus()};
for(const event of ['timeupdate','play','pause','ended'])player.addEventListener(event,playbackStatus);
window.addEventListener('resize',paintPreview);
if(window.ResizeObserver)new ResizeObserver(paintPreview).observe($('screen'));
function rotate(step){
  if(step)enableEdits();
  const angle=step?((parseInt(state.rotate)||0)+step+360)%360:0;
  if((step||['90°','270°'].includes(state.rotate))&&state.width!==original&&!state.linked){
    [state.width,state.height]=[state.height,state.width];
  }
  state.rotate=angle?angle+'°':off;
  if(!angle&&state.beforeEdit&&!hasFilters()&&state.video==='ffv1'){
    state.video='copy';
    state.format=state.beforeEdit;
    delete state.beforeEdit;
  }
  draw();
}
$('left').onclick=()=>rotate(-90);
$('turn').onclick=()=>rotate(90);
$('upright').onclick=()=>rotate(0);

const videoEncoders={mpeg4:'MPEG-4 · MP4','libvpx-vp9':'VP9 · WebM'};
const audioEncoders={libmp3lame:'MP3',aac:'AAC · M4A',libopus:'Opus · MKA'};
function isStandard(){
  return videos[state.format]?Object.hasOwnProperty.call(videoEncoders,state.video):Object.hasOwnProperty.call(audioEncoders,state.audio);
}
function rates(){
  const s=state;
  const video=!!videos[s.format];
  const originalKbps=file&&duration>0?file.size*8/1000/duration:0;
  const audio=s.audio===off?0:parseInt(s.rate)||128;
  const kbps=video?Math.max(64,Math.round((originalKbps||4000)*(100-s.amount)/100-audio)):0;
  const seconds=duration?Math.max(0,Math.min(duration-(+s.start),s.length===''?duration:+s.length)):0;
  return {kbps,audio,seconds,originalKbps};
}
function sizeText(bytes){
  return bytes>1e9?(bytes/1e9).toFixed(2)+' GB':bytes>=1e6?(bytes/1e6).toFixed(2)+' MB':Math.round(bytes/1e3)+' KB';
}
function showEstimate(){
  const {kbps,audio,seconds,originalKbps}=rates();
  const total=kbps+audio;
  const estimated=seconds*total*125;
  $('percent').textContent=t('Giảm khoảng')+' '+state.amount+'%';
  $('sizeEstimate').textContent=seconds&&originalKbps?sizeText(seconds*originalKbps*125)+' → ≈ '+sizeText(estimated):t('Đang chờ thời lượng tệp');
  $('rateHint').textContent=total+' kb/s · '+t('Ước tính theo thời lượng và tốc độ dữ liệu. Kết quả thực tế có thể khác.');
  return seconds&&originalKbps?'≈ '+sizeText(estimated):'';
}
function showCompression(){
  const s=state,video=!!videos[s.format];
  const encoders=video?videoEncoders:audioEncoders;
  const selected=video?s.video:s.audio;
  const standard=isStandard();
  $('standard').hidden=!standard;
  if(!standard)return '';
  $('encoder').innerHTML=Object.entries(encoders).map(([code,name])=>'<option value="'+code+'">'+name+'</option>').join('');
  $('encoder').value=selected;
  $('codecHelp').textContent=t(video?(s.video==='mpeg4'?'Xử lý nhanh, lưu dưới dạng MP4.':'Dành cho video web. Xử lý chậm hơn nhưng thường giữ chi tiết tốt hơn.'):'Âm thanh cho nhạc và giọng nói.');
  $('amount').value=s.amount;
  $('amount').hidden=!video;
  $('standard').querySelectorAll('.line').forEach(el=>el.hidden=!video);
  $('rateBox').hidden=video;
  $('audioRate').innerHTML=choices(['64k','96k','128k','160k','192k','256k','320k'],s.rate);
  if(video&&s.manualQuality){
    $('sizeEstimate').textContent=t('Sau khi lưu, ứng dụng sẽ hiển thị dung lượng thực tế.');
    $('rateHint').textContent='';
    $('percent').textContent=t('Tùy chỉnh');
    return '';
  }
  return showEstimate();
}
function standardCodec(code){
  const s=state;
  s.manualQuality=false;
  if(code in videoEncoders){
    s.video=code;
    s.format=code==='mpeg4'?'MP4':'WebM';
    if(s.audio!==off)s.audio=code==='mpeg4'?'aac':'libopus';
    if(s.audio==='libopus')s.hz=original;
  }else{
    s.audio=code;
    s.format=({aac:'M4A',libmp3lame:'MP3',libopus:'MKA'})[code];
    if(code==='libopus')s.hz=original;
  }
  draw();
}
$('encoder').onchange=e=>standardCodec(e.target.value);
$('amount').oninput=e=>{
  state.amount=Number(e.target.value);
  state.manualQuality=false;
  if(['copy','flac'].includes(state.audio))state.audio=state.video==='libvpx-vp9'?'libopus':'aac';
  render();
};
$('amount').onchange=draw;
$('audioRate').onchange=e=>{state.rate=e.target.value;draw()};

function outputSummary(){
  const s=state,video=!!videos[s.format];
  const loss=video?s.video==='ffv1':s.audio==='flac';
  const copy=video?s.video==='copy'&&['copy',off].includes(s.audio):s.audio==='copy';
  const changed=video&&hasFilters()||s.audio!==off&&s.audio!=='copy'&&(+s.volume!==100||s.hz!==original||s.channels!==original);
  const [w,h]=dimensions();
  const estimate=showCompression();
  $('summary').textContent=[video&&w&&h&&sizeValid()?w+' × '+h:video?t('Video'):t('Âm thanh'),s.format,estimate].filter(Boolean).join(' · ');
  $('keep').disabled=changed;
  $('keepNote').textContent=t(changed?'Bỏ chỉnh sửa hình hoặc âm thanh để chép nguyên bản.':'Giữ dữ liệu gốc, không nén lại. Có thể cắt lệch đôi chút.');
  const choice=copy?'keep':loss?'loss':isStandard()?'small':'custom';
  for(const id of ['keep','loss','small'])$(id).setAttribute('aria-pressed',choice===id);
  const parts=[choice==='custom'?t('Tùy chỉnh'):$(choice).querySelector('strong').textContent];
  if(video&&s.audio===off)parts.push(t('Đã tắt tiếng'));
  if(copy&&video&&(+s.start||s.length!==''))parts.push(t('Cắt khi chép luồng có thể lệch đến khung hình khóa.'));
  if(loss)parts.push(t('Tệp có thể rất lớn.'));
  $('currentMode').textContent=parts.join(' · ');
}
function hasFilters(){
  return state.video!=='copy'&&(state.rotate!==off||state.effect!==off||state.fps!==original||state.width!==original);
}
function syncSimple(){
  const s=state,v=videos[s.format],audioOnly=file&&isAudio(file);
  paintPreview();
  syncSize();
  outputSummary();
  $('trim').hidden=task!=='cut'||!duration;
  $('quick').hidden=!['filters','audioSettings'].includes(task);

  $('mono').hidden=task!=='filters';
  $('mute').hidden=!v||task!=='audioSettings';
  $('mute').querySelector('span').textContent=t(s.audio===off?'Bật tiếng':'Tắt tiếng');

  if(file){
    $('info').textContent=[t('Xem trước'),player.videoWidth?player.videoWidth+'×'+player.videoHeight:'',(file.size/1048576).toFixed(1)+' MB'].filter(Boolean).join(' · ');
  }

  const flags={turn:s.video!=='copy'&&s.rotate!==off,mono:s.video!=='copy'&&s.effect==='Đen trắng',mute:s.audio===off};
  for(const [key,value] of Object.entries(flags))$(key).setAttribute('aria-pressed',!!value);

  if(duration){
    const a=+s.start,b=s.length===''?duration:a+(+s.length);
    $('from').textContent=clock(a);
    $('to').textContent=clock(b);
    $('segment').style.left=Math.min(100,100*a/duration)+'%';
    $('segment').style.right=Math.max(0,100-100*b/duration)+'%';
  }
}
function mark(start,end){
  if(end<=start){$('note').textContent=t('Mốc kết thúc phải sau mốc bắt đầu.');return;}
  state.start=start;
  state.length=end===duration?'':round(end-start);
  draw();
}
$('markIn').onclick=()=>mark(round(player.currentTime),state.length===''?duration:round(+state.start+(+state.length)));
$('markOut').onclick=()=>mark(+state.start,round(player.currentTime));
$('reset').onclick=()=>mark(0,duration);
function quality(id){
  if(id==='keep'&&videos[state.format]&&hasFilters()&&!confirm(t('Chọn Giữ gốc sẽ bỏ bộ lọc hình ảnh. Tiếp tục?')))return;
  const s=state,audioOnly=!videos[s.format];
  delete s.beforeEdit;
  if(!audioOnly&&id==='keep'){
    clearSize();
    Object.assign(s,{rotate:off,effect:off,width:original,fps:original});
  }
  if(id==='small'){
    s.rate='128k';
    standardCodec(audioOnly?'libmp3lame':'mpeg4');
  }else if(audioOnly){
    s.format=id==='keep'?'MKA':'FLAC';
    s.audio=id==='keep'?'copy':'flac';
  }else{
    s.format='MKV';
    s.video=id==='keep'?'copy':'ffv1';
    if(s.audio!==off)s.audio=id!=='keep'&&(+s.volume!==100||s.hz!==original||s.channels!==original)?'flac':'copy';
  }
  tab=audioOnly?1:0;
  draw();
}
for(const id of ['keep','loss','small'])$(id).onclick=()=>{
  if($(id).getAttribute('aria-pressed')!=='true')quality(id);
  $('outputMode').open=id==='small';
};
$('mono').onclick=()=>{
  enableEdits();
  state.effect=state.effect==='Đen trắng'?off:'Đen trắng';
  draw();
};
$('mute').onclick=()=>{
  state.audio=state.audio===off?(state.format==='MKV'?'copy':audios[state.format][0]):off;
  draw();
};
$('expert').ontoggle=()=>{
  if(!$('expert').open&&tool!=='auto'){
    changeTool('auto');
    if(tool!=='auto')$('expert').open=true;
  }
};

let task='',videoBackup=null;
const taskButtons=[...document.querySelectorAll('#taskGrid button')];
const audioFormats=formats.filter(fmt=>!videos[fmt]);
function openTask(id){
  if(tool==='probe')changeTool('auto');
  if(id===task)id='';
  $('outputMode').open=false;
  const s=state;
  if(['videoSettings','filters','compress'].includes(id)&&!videos[s.format]){
    const restore=videoBackup||{...defaults(),format:'MKV',video:'copy',audio:'copy'};
    state={...restore,start:s.start,length:s.length,folder:s.folder};
  }
  task=id;
  if(id==='extract'&&videos[s.format]){
    videoBackup={...s};
    s.format='MKA';
    s.audio='copy';
    tab=1;
  }
  if(id==='compress'){
    if(!isStandard())quality('small');
    $('outputMode').open=true;
  }
  if(id==='remux'&&hasFilters()&&videos[state.format]){task='';quality('keep');if(state.video==='copy')task='remux';}
  else if(id==='remux')quality('keep');
  if(id==='audioSettings')tab=1;
  if(id==='videoSettings')tab=0;
  if(id==='filters')tab=2;
  if(id==='cut')tab=3;
  draw();
}
taskButtons.forEach(b=>b.onclick=()=>openTask(b.id));
$('done').onclick=()=>openTask('');
function drawTask(){
  const s=state,v=videos[s.format],sound=file&&isAudio(file);
  taskButtons.forEach(b=>{
    b.disabled=!!sound&&['videoSettings','filters','compress','extract'].includes(b.id);
    b.setAttribute('aria-pressed',task===b.id);
    b.setAttribute('aria-expanded',task===b.id);
  });
  $('panel').hidden=!task||task==='compress';
  $('title').textContent=task?$(task).textContent:'';
  $('dest').hidden=!['extract','convert','remux'].includes(task);
  const available=sound||task==='extract'?audioFormats:task==='convert'?formats:v?['MKV','MP4','WebM']:audioFormats;
  $('format').innerHTML=choices(available,s.format);
  const selectBasic=(key,label,values)=>select(key,label,values).replace('id="'+key+'"','id="simple-'+key+'" data-key="'+key+'"');
  let html='';
  if(task==='cut'&&duration&&s.video==='copy')html='<small class="wide">'+t('Cắt chính xác hơn với chế độ không mất chất lượng.')+'</small>';
  if(task==='cut'&&!duration)html=field('simple-start','Bắt đầu (giây)')+field('simple-length','Thời lượng (giây)','Đến hết');
  if(task==='filters'||task==='videoSettings'){
    if(task==='filters'&&s.video==='copy')html+='<small class="wide">'+t('Bộ lọc sẽ tự bật chế độ không mất chất lượng khi đang giữ gốc.')+'</small>';
    html+=task==='filters'?selectBasic('effect','Hiệu ứng',[off,...Object.keys(effects)]):
      selectBasic('width','Chiều rộng có sẵn',[original,3840,1920,1280,1080,854,640,480])+selectBasic('fps','FPS',[original,24,25,30,50,60]);
  }
  if(task==='audioSettings'){
    if(s.audio!==off)html='<label class="wide">'+t('Âm lượng')+' <b id="level">'+(s.audio==='copy'?100:s.volume)+'%</b><input type="range" id="gain" min="0" max="200" value="'+(s.audio==='copy'?100:s.volume)+'"></label><small class="wide">'+t('Chỉnh âm lượng sẽ mã hóa lại âm thanh.')+'</small>';
    else html='<small class="wide">'+t('Đã tắt tiếng')+'</small>';
  }
  if(task==='extract'&&s.audio==='copy')html='<small class="wide">'+t('Chép âm thanh gốc')+' · MKA</small>';
  if(task==='remux'&&(v&&s.video!=='copy'||![off,'copy'].includes(s.audio)))html='<small class="wide">'+t('Đang dùng cài đặt riêng. Chất lượng có thể thay đổi.')+'</small>';
  $('basic').innerHTML=html;
  if($('simple-start')){
    $('simple-start').value=s.start;
    $('simple-length').value=s.length;
  }
}
$('basic').oninput=e=>{
  const el=e.target,s=state;
  if(el.id==='gain'){
    if(s.audio==='copy')s.audio=audios[s.format].find(a=>a!=='copy'&&a!==off);
    s.volume=el.value;
    $('level').textContent=s.volume+'%';
    if($('volume')){$('volume').value=s.volume;$('value').textContent=s.volume;}
    render();
    return;
  }
  if(el.type==='number'){
    const key=el.id.slice(7);
    s[key]=el.value;
    if($(key))$(key).value=el.value;
    render();
    return;
  }
  if(el.dataset.key){
    if(s.video==='copy')enableEdits();
    s[el.dataset.key]=el.value;
    if(el.dataset.key==='width'){clearSize();s.width=el.value;s.limitWidth=task==='compress';}
  }
  draw();
};
$('basic').onchange=e=>{if(e.target.id==='gain')draw()};

let processing=false,phase='',timer,started=0,changed=0,lastProgress='',storageHint='',targetSeconds=0;
const displayClock=seconds=>clock(Math.max(0,seconds)).split('.')[0];
function tick(){
  const now=performance.now();
  $('elapsed').textContent=displayClock((now-started)/1000);
  const idle=Math.floor((now-changed)/1000);
  const warning=idle>=15&&processing&&phase!=='choose'?t('Chưa có tiến triển mới trong')+' '+idle+' '+t('giây')+'.':'';
  $('notice').textContent=[warning,storageHint].filter(Boolean).join(' ');
}
function showPercent(fraction){
  if(!Number.isFinite(fraction)||fraction<0){
    $('meter').removeAttribute('value');
    $('pct').textContent='';
    return;
  }
  const pct=Math.min(99.9,Math.max(0,fraction*100));
  $('meter').value=pct;
  $('pct').textContent=pct.toFixed(1)+'%';
}
function jobProgress(data){
  if(!processing)return;
  const saving=data.saved>=0;
  const probe=tool==='probe';
  const bytes=saving?data.saved:Math.max(data.bytes||0,data.muxBytes||0);
  const seconds=Math.max(0,data.ms||0)/1000;
  const signature=[bytes,data.frames,seconds,saving].join('/');
  if(lastProgress!==signature){changed=performance.now();lastProgress=signature;}
  if(data.command){
    $('cmdline').textContent='$ '+data.command;
    if(phase==='working'&&!$('stop').disabled)$('jobTitle').textContent=t(probe?'Đang đọc thông tin':'Đang chạy FFmpeg');
  }
  $('free').textContent=sizeText(data.free);
  $('written').textContent=probe?'—':sizeText(bytes);
  const box=$('streamLog');
  const atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<32;
  const lines=(data.lines||'').replace(/\r\n?/g,'\n').trim();
  if(lines!==box.textContent){
    box.textContent=lines;
    if(atEnd)box.scrollTop=box.scrollHeight;
  }
  if(saving){
    showPercent(data.bytes?bytes/data.bytes:NaN);
    $('statline').textContent=sizeText(bytes)+' / '+sizeText(data.bytes);
    $('eta').textContent='—';
  }else if(!probe){
    showPercent(targetSeconds>0&&seconds>0?seconds/targetSeconds:NaN);
    $('eta').textContent=data.speed>0&&targetSeconds>seconds?displayClock((targetSeconds-seconds)/data.speed):'—';
    const stats=['frame='+(data.frames==null?'—':data.frames),'fps='+(data.fps>0?data.fps.toFixed(1):'—'),'size='+sizeText(bytes),
      'time='+clock(seconds),'speed='+(data.speed>0?data.speed.toFixed(2)+'x':'—')];
    $('statline').textContent=stats.join('  ');
  }
  storageHint=!saving&&bytes>data.free?t('Chưa đủ chỗ cho bản sao trên bộ nhớ trong. Khi lưu, hãy chọn ổ khác có đủ chỗ.'):'';
  tick();
}
function completeJob(status,detail){
  phase=status;
  $('retrySave').hidden=status!=='retry';
  processing=['working','saving','choose'].includes(status);
  $('jobTitle').textContent=t(({retry:'Chưa lưu tệp',working:'Đang mở tệp…',choose:'Chọn nơi lưu',saving:'Đang lưu…',info:'FFprobe',error:'Không thể xử lý tệp',done:'Đã lưu',cancel:'Đã hủy'})[status]);
  $('log').textContent=detail||'';
  $('meter').hidden=!processing;
  $('stop').hidden=status==='saving'||status==='choose';
  $('stop').disabled=false;
  $('stop').textContent=t(status==='retry'?'Bỏ bản tạm':processing?'Hủy':'Xong');
  if(status==='working'){
    started=changed=performance.now();
    targetSeconds=+state.length||Math.max(0,duration-(+state.start));
    storageHint=lastProgress='';
    for(const id of ['cmdline','streamLog','statline'])$(id).textContent='';
    for(const id of ['eta','written','free'])$(id).textContent='—';
    $('copyLog').textContent=t('Sao chép nhật ký');
    showPercent(NaN);
    clearInterval(timer);
    tick();
    timer=setInterval(tick,1000);
  }else if(status==='saving'||status==='choose'){
    clearInterval(timer);
    timer=setInterval(tick,1000);
    changed=performance.now();
    storageHint='';
    $('eta').textContent='—';
    showPercent(0);
  }else{
    clearInterval(timer);
    storageHint='';
    tick();
    $('pct').textContent=status==='done'?'100%':'';
    $('eta').textContent='—';
    if(status==='retry')$('notice').textContent=t('Chọn nơi lưu khác mà không cần xử lý lại.');
    if(status==='error'){
      const text=detail+' '+$('streamLog').textContent;
      if(/ENOSPC|no space left|disk full/i.test(text))$('notice').textContent=t('Không đủ chỗ trống. Hãy giải phóng bộ nhớ hoặc giảm kích thước video.');
      else if(/EACCES|SecurityException|permission denied/i.test(text))$('notice').textContent=t('Hãy chọn lại tệp bằng trình chọn tệp của Android.');
    }
  }
  if(!$('job').open)$('job').showModal();
}
$('copyLog').onclick=async()=>{
  const value=['cmdline','streamLog','statline','log'].map(id=>$(id).textContent).filter(Boolean).join('\n');
  if(window.Android)Android.copy(value);
  else await navigator.clipboard.writeText(value);
  $('copyLog').textContent=t('Đã sao chép');
};
$('retrySave').onclick=()=>Android.retrySave();
$('job').oncancel=e=>{if(processing||phase==='retry')e.preventDefault()};
$('stop').onclick=()=>{
  if(processing){
    $('stop').disabled=true;
    $('jobTitle').textContent=t('Đang hủy…');
    Android.cancelJob();
  }else{
    if(phase==='retry')Android.discard();
    $('job').close();
  }
};
$('export').onclick=()=>{
  if(processing||!file)return;
  player.pause();
  const probe=tool==='probe';
  const args=probe?[]:build(true);
  const name=$('out').value.trim()+'.'+state.format.toLowerCase();
  completeJob('working','');
  try{Android.processFile(JSON.stringify(args),probe?'info.mkv':name,probe);}
  catch(e){completeJob('error',String(e));}
};

let saved='';
try{saved=window.Android?Android.language():localStorage.getItem('language');}catch{}
resetOriginal();
changeLanguage(locales.includes(saved)?saved:'en');
