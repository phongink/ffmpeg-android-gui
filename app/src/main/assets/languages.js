// Vietnamese, English, Simplified Chinese, Japanese, Korean
const locales = ['vi','en','zh','ja','ko'];
const messages = [
['Ngôn ngữ','Language','语言','言語','언어'],
['Hướng dẫn','Help','帮助','ヘルプ','도움말'],
['Chọn tệp','Choose file','选择文件','ファイルを選択','파일 선택'],
['Chọn video hoặc âm thanh','Choose video or audio','选择视频或音频','動画または音声を選択','동영상 또는 오디오 선택'],
['Chọn tệp trong thư mục Download','Choose a file in Download','请选择 Download 文件夹中的文件','Download フォルダ内のファイルを選択','Download 폴더에서 파일 선택'],
['Chạm để đổi tệp','Tap to change file','点按更换文件','タップして変更','탭하여 파일 변경'],
['Tác vụ','Task','任务','操作','작업'],
['Đổi định dạng','Convert','转换格式','形式変換','형식 변환'],
['Tách âm thanh','Extract audio','提取音频','音声抽出','오디오 추출'],
['Cắt đoạn','Trim','剪辑','切り抜き','구간 자르기'],
['Nén video','Compress video','压缩视频','動画圧縮','동영상 압축'],
['Thiết lập','Settings','设置','設定','설정'],
['Lệnh FFmpeg','FFmpeg command','FFmpeg 命令','FFmpeg コマンド','FFmpeg 명령어'],
['Sao chép lệnh','Copy command','复制命令','コマンドをコピー','명령어 복사'],
['Dán lệnh vào Termux để xử lý tệp','Paste into Termux to process the file','粘贴到 Termux 中运行','Termux に貼り付けて実行','Termux에 붙여넣어 실행하세요'],
['Chất lượng','Quality','质量','品質','품질'],
['Cân bằng','Balanced','均衡','標準','균형'],
['Cao','High','高','高画質','고화질'],
['Dung lượng nhỏ','Smaller file','较小文件','サイズ優先','작은 파일'],
['Định dạng','Format','格式','形式','형식'],
['Bắt đầu (giây)','Start (seconds)','开始时间（秒）','開始（秒）','시작 (초)'],
['Thời lượng (giây)','Duration (seconds)','时长（秒）','長さ（秒）','길이 (초)'],
['Chiều cao tối đa','Max height','最大高度','最大の高さ','최대 높이'],
['Bitrate','Bitrate','比特率','ビットレート','비트 전송률'],
['Tên đầu ra','Output name','输出文件名','出力ファイル名','출력 파일명'],
['Chọn tệp để tạo lệnh.','Choose a file to generate a command.','选择文件以生成命令。','ファイルを選ぶとコマンドが表示されます。','파일을 선택하면 명령어가 표시됩니다.'],
['Hãy chọn video để nén.','Select a video to compress.','请选择要压缩的视频。','圧縮する動画を選択してください。','압축할 동영상을 선택하세요.'],
['Kiểm tra lại tên tệp.','Check the file name.','请检查文件名。','ファイル名を確認してください。','파일명을 확인하세요.'],
['Tên đầu ra trùng tệp gốc.','Choose a different output name.','请使用与原文件不同的名称。','元のファイルとは別の名前を指定してください。','원본과 다른 이름을 입력하세요.'],
['Điểm bắt đầu phải từ 0 và thời lượng phải lớn hơn 0.','Start must be 0 or later and duration must be positive.','开始时间不能为负，时长必须大于零。','開始は0秒以上、長さは0秒より大きくしてください。','시작은 0 이상, 길이는 0보다 커야 합니다.'],
['Đã sao chép lệnh','Command copied','命令已复制','コピーしました','명령어 복사 완료'],
['Nhấn giữ lệnh để sao chép thủ công','Long press the command to copy it','长按命令以复制','長押ししてコピーしてください','명령어를 길게 눌러 복사하세요'],
['Cách sử dụng','How to use FFm','使用方法','使い方','사용 방법'],
['Đã hiểu','Got it','知道了','閉じる','확인'],
['Trong Termux, chạy lần lượt hai lệnh sau và cấp quyền truy cập bộ nhớ.','Run these commands in Termux in order and grant storage access.','在 Termux 中依次运行以下命令并授予存储权限。','Termux で次のコマンドを順に実行し、ストレージへのアクセスを許可します。','Termux에서 다음 명령을 순서대로 실행하고 저장소 접근을 허용하세요.'],
['Đặt tệp trực tiếp trong thư mục Download của bộ nhớ trong. FFm chỉ đọc tên tệp để soạn lệnh.','Place the file directly in internal storage’s Download folder. FFm uses only its name.','将文件直接放在内部存储的 Download 文件夹中。FFm 仅使用文件名。','内部ストレージの Download 直下にファイルを置きます。FFm はファイル名だけを使います。','내부 저장소의 Download 폴더 바로 아래에 파일을 두세요. FFm은 파일명만 사용합니다.'],
['Chọn tệp và tác vụ. Sao chép lệnh rồi dán vào Termux và nhấn Enter.','Choose a file and a task. Copy the command, paste it into Termux and press Enter.','选择文件和任务。复制命令并粘贴到 Termux 中，按回车键。','ファイルと操作を選び、コマンドをコピーして Termux に貼り付け、Enter を押します。','파일과 작업을 선택하세요. 명령어를 복사해 Termux에 붙여넣고 Enter를 누르세요.'],
['Tìm tệp mới trong Download. Nếu tên đã tồn tại, hãy đổi tên đầu ra. Tệp cũ được giữ nguyên.','Find the result in Download. If the name already exists, choose another. Existing files are preserved.','在 Download 中查看结果。如果文件名已存在，请更改输出名称。已有文件不会被覆盖。','出力先は Download です。同名のファイルがある場合は別の名前を指定してください。上書きはしません。','결과는 Download에 저장됩니다. 같은 이름이 있으면 출력 이름을 바꾸세요. 기존 파일은 유지됩니다.']
];
const dictionary = new Map(messages.map(row=>[row[0],row]));
let language = 0;
function t(key){
  const row = dictionary.get(key);
  return row ? row[language] : key;
}
for(const line of `Thiết lập nhanh|Quick settings|快速设置|クイック設定|빠른 설정
Âm thanh|Audio|音频|音声|오디오
Bộ lọc|Filters|滤镜|フィルター|필터
Tự sửa|Edit|编辑|編集|편집
Giữ nguyên|Original|保持原样|元のまま|원본
Tắt|Off|关闭|オフ|끄기
Chép luồng|Stream copy|复制流|ストリームコピー|스트림 복사
Tùy chỉnh|Custom|自定义|カスタム|사용자 설정
Luồng video|Video stream|视频流|映像ストリーム|비디오 스트림
Luồng âm thanh|Audio stream|音频流|音声ストリーム|오디오 스트림
Kênh|Channels|声道|チャンネル|채널
Âm lượng|Volume|音量|音量|볼륨
Xoay|Rotate|旋转|回転|회전
Chiều rộng|Width|宽度|幅|너비
Hiệu ứng|Effect|效果|エフェクト|효과
Đen trắng|Grayscale|灰度|白黒|흑백
Lật ngang|Mirror|水平翻转|左右反転|좌우 반전
Khử nhiễu|Denoise|降噪|ノイズ除去|노이즈 제거
Đến hết|To end|直到结束|最後まで|끝까지
Chọn tệp để bắt đầu.|Choose a file to begin.|请选择文件以使用此示例。|ファイルを選んでください。|파일을 선택하세요.
Chọn codec để áp dụng bộ lọc.|Select an encoder to enable filters.|选择编码器以启用滤镜。|フィルターには再エンコードが必要です。|필터를 사용하려면 인코더를 선택하세요.
Cắt khi chép luồng có thể lệch đến khung hình khóa.|Stream copy may cut at a nearby keyframe.|复制流时可能在附近的关键帧剪切。|コピー時はキーフレームで切れる場合があります。|복사 시 키프레임에서 잘릴 수 있습니다.
Kiểm tra lệnh trước khi chạy trong Termux.|Review before running in Termux.|在 Termux 中运行前请检查命令。|Termux で実行する前に確認してください。|Termux에서 실행하기 전에 확인하세요.
Đổi chế độ sẽ bỏ chỉnh sửa. Tiếp tục?|Discard manual edits?|放弃手动编辑？|編集を破棄しますか？|수정 사항을 버릴까요?
Đường dẫn thư mục|Folder path|文件夹路径|フォルダパス|폴더 경로
Kiểm tra đường dẫn và thông số.|Check the path and settings.|检查路径和参数。|パスと設定を確認してください。|경로와 설정을 확인하세요.
Mã hóa lại|Re-encode|重新编码|再エンコード|다시 인코딩
Giữ codec tương thích với định dạng đích.|Use compatible codecs for stream copy.|复制时请确保编码与输出格式兼容。|コピー時は出力形式との互換性を確認してください。|복사 시 출력 형식과 코덱 호환성을 확인하세요.`.split('\n')){
  const row=line.split('|');
  dictionary.set(row[0],row);
}
for(const line of `Không thể phát tệp này trên thiết bị.|Preview unavailable on this device.|设备不支持预览。|この端末では再生できません。|이 기기에서 미리 볼 수 없습니다.
Toàn bộ|Full clip|全部|全体|전체
Từ|From|从|開始|시작
Đến|To|到|終了|끝
Tua video rồi chạm Từ hoặc Đến để đặt mốc.|Seek in the original, then tap From or To.|拖动原片进度条，再点起点或终点。|原本をシークして開始か終了をタップします。|원본에서 이동한 뒤 시작이나 끝을 누르세요.
Tắt tiếng|Mute|静音|消音|음소거
Giữ gốc|Original|保留原始|無劣化コピー|원본 유지
Gọn nhẹ|Compact|小文件|軽量|용량 절약
Chế độ chuyên gia|Expert mode|专家模式|上級者モード|전문가 모드
Sao chép luồng đã chọn, không mã hóa lại. Điểm cắt có thể lệch đến khung hình khóa.|Copies selected streams without re-encoding. Cuts may shift to a keyframe.|直接复制所选流，不重新编码。剪切点可能偏移到关键帧。|選択したストリームを再圧縮せずコピーします。カット位置がキーフレームにずれる場合があります。|선택한 스트림을 그대로 복사합니다. 키프레임에 따라 잘리는 위치가 달라질 수 있습니다.
FFV1 giữ nguyên điểm ảnh sau chỉnh sửa. Tệp MKV có thể rất lớn và cần trình phát tương thích.|FFV1 preserves edited pixels. MKV files can be very large and require a compatible player.|FFV1 保留编辑后的像素。MKV 文件可能很大，需要兼容的播放器。|FFV1 は編集後の画素を保持します。MKV は大きくなり、対応プレーヤーが必要です。|FFV1은 편집 후 픽셀을 보존합니다. MKV 파일이 매우 커질 수 있으며 호환 플레이어가 필요합니다.
Nén lại để giảm dung lượng. Có thể mất chi tiết.|Re-encoding for smaller files may lose detail.|重新压缩可能损失细节。|再圧縮で細部が失われる場合があります。|재압축으로 세부 정보가 손실될 수 있습니다.
Chọn Giữ gốc sẽ bỏ bộ lọc hình ảnh. Tiếp tục?|Original removes video filters. Continue?|保留原始将移除视频滤镜。继续？|映像フィルターを解除しますか？|원본 유지를 선택하면 영상 필터가 제거됩니다. 계속할까요?
Kiểm tra thiết lập chuyên gia trước khi xuất.|Check expert settings before exporting.|导出前请检查专家设置。|出力前に詳細設定を確認してください。|내보내기 전에 전문가 설정을 확인하세요.
Xem bản gốc|Original preview|原片预览|元の映像|원본 미리보기
Đặt tệp trực tiếp trong thư mục Download của bộ nhớ trong. Bạn cũng có thể sửa đường dẫn trong chế độ chuyên gia.|Use Download or set the folder path in expert mode.|使用 Download 或在专家模式中设置路径。|Download を使うか上級者モードでパスを設定します。|Download를 사용하거나 전문가 모드에서 경로를 설정하세요.
Mốc kết thúc phải sau mốc bắt đầu.|End must be after start.|结束时间必须晚于开始时间。|終了は開始より後にしてください。|종료 시간은 시작 시간보다 뒤여야 합니다.`.split('\n')){
  const row=line.split('|');
  dictionary.set(row[0],row);
}
for(const line of `Xong|Done|完成|完了|완료
Áp dụng bộ lọc với Lossless|Enable filters with Lossless|启用无损滤镜|ロスレスでフィルターを使う|무손실 필터 사용
Đã chọn định dạng âm thanh. Chọn Video để quay lại.|Audio output selected. Tap Video to return.|当前为音频输出。点按视频返回。|音声出力中です。動画に戻るには Video を選択します。|오디오 출력입니다. Video를 눌러 돌아가세요.
Chọn Giữ gốc để chép luồng mà không mã hóa lại.|Choose Original to copy streams without re-encoding.|选择保留原始以直接复制流。|元のままコピーするには無劣化コピーを選択します。|원본 유지를 선택하면 재인코딩 없이 복사합니다.
Chất lượng tùy chỉnh. Kiểm tra codec trong Video và Âm thanh.|Custom quality. Check Video and Audio codecs.|自定义质量。请检查视频与音频编码。|画質設定を変更しました。映像と音声のコーデックを確認してください。|사용자 설정입니다. 영상 및 오디오 코덱을 확인하세요.`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Kích thước|Resolution|分辨率|解像度|해상도
Mức nén|Compression|压缩级别|圧縮率|압축 수준
Nhẹ|Light|轻度|低|낮음
Mạnh|Strong|强力|高|높음
Chép âm thanh gốc|Copy original audio|复制原始音频|元の音声をコピー|원본 오디오 복사
Giữ nguyên tốc độ khung hình|Original frame rate|原始帧率|元のフレームレート|원본 프레임 속도
Đã tắt tiếng|Muted|已静音|ミュート中|음소거됨
Bật tiếng|Unmute|取消静音|消音解除|음소거 해제
Chỉnh âm lượng sẽ mã hóa lại âm thanh.|Changing volume re-encodes audio.|调整音量会重新编码音频。|音量調整で音声を再エンコードします。|볼륨을 바꾸면 오디오가 다시 인코딩됩니다.
Bộ lọc sẽ dùng Lossless nếu đang giữ gốc.|Filters use Lossless when Original is active.|保留原始时添加滤镜将启用无损模式。|コピー時にフィルターを使うとロスレスに切り替わります。|원본 유지 중 필터를 쓰면 무손실로 전환합니다.`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Xuất tệp|Export file|导出文件|書き出す|파일 내보내기
Phân tích tệp|Inspect file|分析文件|ファイル解析|파일 분석
Đang xử lý…|Processing…|处理中…|処理中…|처리 중…
Đang lưu…|Saving…|正在保存…|保存中…|저장 중…
Đã lưu|Saved|已保存|保存しました|저장됨
Đã hủy|Cancelled|已取消|キャンセルしました|취소됨
Hủy|Cancel|取消|キャンセル|취소
Không thể xử lý tệp|Unable to process file|无法处理文件|処理できませんでした|처리 실패
Chọn tệp và công cụ bên dưới video.|Choose a file and a tool below the preview.|选择文件和预览下方的工具。|ファイルとプレビュー下のツールを選択します。|파일과 미리보기 아래 도구를 선택하세요.
Chọn chất lượng rồi nhấn Xuất tệp. Giữ ứng dụng mở và chọn nơi lưu khi xử lý xong.|Choose quality and tap Export file. Keep the app open and choose a destination when processing finishes.|选择质量并点导出文件。保持应用打开，处理完成后选择保存位置。|画質を選び書き出します。処理中はアプリを開いたままにし、完了後に保存先を選びます。|화질을 선택하고 내보내세요. 앱을 열어 두고 처리 후 저장 위치를 선택하세요.
Cần đủ bộ nhớ trống cho tệp tạm và bản lưu.|Allow space for both a temporary file and the saved copy.|请为临时文件和保存副本留出空间。|一時ファイルと保存用の空き容量が必要です。|임시 파일과 저장본을 위한 공간이 필요합니다.
Lệnh tự sửa chỉ có thể sao chép.|Custom commands are copy-only.|自定义命令仅可复制。|手動編集したコマンドはコピー専用です。|수동 명령은 복사만 가능합니다.
Codec này chỉ dùng khi sao chép lệnh.|This codec is for copied commands only.|此编码器仅用于复制命令。|このコーデックはコピー用です。|이 코덱은 명령어 복사 전용입니다.
Chọn tệp trên thiết bị|Select media on this device|选择设备上的媒体|端末から選択|기기에서 선택
Xử lý trên thiết bị|Processed on device|本地处理|端末内で処理|기기에서 처리
Thư mục cho lệnh sao chép|Folder for copied commands|复制命令的文件夹|コピー用パス|복사용 폴더`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Không mất chất lượng|Lossless|无损|ロスレス|무손실
Giảm dung lượng|Smaller file|小文件|容量優先|용량 절약
Đổi đuôi giữ gốc|Repack only|无损换封装|再圧縮なし|원본 재포장
Kích thước video|Video size|视频尺寸|動画サイズ|영상 크기
Sao chép hình và tiếng mà không nén lại. Điểm cắt có thể sớm hơn vị trí bạn chọn.|Keeps the original picture and sound without recompression. A cut may start slightly earlier.|直接复制原始画面和声音，剪切点可能稍早。|映像と音声を再圧縮せずにコピーします。切り出しが少し早く始まる場合があります。|원본 영상과 소리를 재압축하지 않습니다. 조금 일찍 잘릴 수 있습니다.
Giữ nguyên chi tiết hình ảnh sau chỉnh sửa. Tệp có thể rất lớn và một số máy không phát được.|Keeps every picture detail after editing. Files can be large and may need a compatible player.|保留编辑后的画面细节。文件较大，可能需要兼容的播放器。|編集後の画質を保ちます。ファイルが大きくなり、再生できない端末もあります。|편집 후 화질을 유지합니다. 파일이 커지며 호환 플레이어가 필요할 수 있습니다.
Bộ lọc sẽ tự bật chế độ không mất chất lượng khi đang giữ gốc.|Applying a filter switches Original to Lossless.|添加滤镜会从原始切换为无损。|フィルターを使うとロスレスに切り替わります。|필터를 쓰면 원본 유지에서 무손실로 전환됩니다.
Giữ nguyên âm thanh, không nén lại.|Copies the sound without recompression.|原样复制声音。|音声を再圧縮せずにコピーします。|소리를 재압축 없이 복사합니다.
Đang dùng cài đặt riêng. Chất lượng có thể thay đổi.|Custom settings may change the quality.|自定义设置可能影响质量。|設定により画質が変わる場合があります。|사용자 설정에 따라 품질이 달라질 수 있습니다.
Xem thông tin tệp|File details|文件详情|ファイル情報|파일 정보
Xem độ phân giải, thời lượng và các bản âm thanh. Tệp gốc không thay đổi.|Inspect resolution, duration and audio tracks without changing the file.|查看分辨率、时长和音轨，不修改原文件。|解像度、長さ、音声トラックを確認します。|원본을 바꾸지 않고 해상도, 길이, 오디오를 확인합니다.
Lưu hình ảnh sau khi chỉnh sửa mà không nén mất chi tiết.|Preserves the edited picture without losing detail.|保留编辑后的画面细节。|編集後の画像を劣化させず保存。|편집 후 화질을 보존합니다.
Nén video cho web, thường cần nhiều thời gian.|Compresses video for the web. Encoding can be slow.|适用于网络视频，编码较慢。|ウェブ向け圧縮。時間がかかる場合があります。|웹 영상 압축용으로 시간이 걸릴 수 있습니다.
Video H.264 dễ phát trên nhiều thiết bị. Chỉ dùng cho lệnh sao chép.|H.264 works on many devices. Copy commands only.|H.264 兼容性好。仅可复制命令。|H.264 は幅広い機器に対応。コマンドのコピー専用。|호환성이 높은 H.264입니다. 명령 복사 전용입니다.
Video H.265 thường tiết kiệm dung lượng. Chỉ dùng cho lệnh sao chép.|H.265 can save space. Copy commands only.|H.265 节省空间。仅可复制命令。|H.265 は容量を節約。コマンドのコピー専用。|용량을 절약하는 H.265입니다. 명령 복사 전용입니다.
Nén video nhanh để xuất tệp nhỏ hơn.|Fast compression for a smaller video.|快速压缩视频。|高速に圧縮します。|빠른 영상 압축입니다.
Tệp đầu ra|Output file|输出文件|出力ファイル|출력 파일
Cắt chính xác hơn với chế độ không mất chất lượng.|Choose Lossless for a more precise cut.|选择无损以更精确剪切。|正確に切るにはロスレスを選択。|정확히 자르려면 무손실을 선택하세요.`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Kích thước tùy chỉnh|Custom size|自定义尺寸|カスタムサイズ|사용자 지정 크기
Chiều cao|Height|高度|高さ|높이
Giữ tỷ lệ gốc|Keep aspect ratio|保持原始比例|縦横比を固定|원본 비율 유지
Đặt lại|Reset|重置|リセット|초기화
Đổi|Change|更改|変更|변경
Tự động|Auto|自动|自動|자동
Nhập số chẵn từ 2 đến 16384 px.|Enter even numbers from 2 to 16384 px.|请输入 2 到 16384 的偶数。|2～16384 の偶数を入力してください。|2에서 16384 사이의 짝수를 입력하세요.
Hình có thể bị kéo giãn nếu đổi tỷ lệ.|Changing the aspect ratio can stretch the picture.|更改比例可能拉伸画面。|比率の変更で映像が伸びる場合があります。|비율을 변경하면 영상이 늘어날 수 있습니다.
Thu nhỏ sẽ làm mất chi tiết dù lưu không mất chất lượng.|Downscaling removes detail even when saved losslessly.|即使无损保存，缩小也会丢失细节。|縮小するとロスレスでも細部が失われます。|무손실 저장을 해도 축소하면 세부 정보가 줄어듭니다.
Không nén lại|No recompression|不重新压缩|再圧縮なし|재압축 없음
Giữ chi tiết sau chỉnh sửa|Preserve edited frames|保留编辑后的画面|編集後の画質を保つ|편집 후 화질 유지
Ưu tiên tệp nhỏ|Reduce file size|减小文件|容量を抑える|용량 줄이기
Giữ chất lượng gốc. Điểm cắt có thể lệch.|Keeps original quality. Cuts may be less precise.|保留原始质量，剪切点可能偏移。|元の品質を維持。カット位置がずれる場合があります。|원본 화질 유지. 자르는 위치가 달라질 수 있습니다.
Chỉ dùng khi không thay đổi hình ảnh.|Available when picture edits are cleared.|撤销画面修改后可用。|映像の変更を解除すると使えます。|영상 편집을 해제하면 사용할 수 있습니다.
Không nén mất thêm chi tiết. Tệp có thể rất lớn.|No further detail loss. Files can be very large.|不再损失细节。文件可能很大。|追加の劣化なし。ファイルが大きくなる場合があります。|추가 화질 손실 없음. 파일이 커질 수 있습니다.
Đã chỉnh hình nên cần mã hóa lại.|Picture edits require re-encoding.|画面已修改，需要重新编码。|編集には再エンコードが必要です。|편집 시 재인코딩이 필요합니다.
Âm thanh gốc|Original sound|原始声音|元の音声|원본 오디오
Video gốc|Original video|原始视频|元の動画|원본 영상
Bản sao|Copy|副本|コピー|복사본
Âm thanh đã chỉnh|Edited sound|已编辑音频|編集済み音声|편집된 오디오`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
dictionary.set('Chiều rộng có sẵn',['Chiều rộng có sẵn','Preset width','预设宽度','幅のプリセット','기본 너비']);
dictionary.set('Tệp có thể rất lớn.',['Tệp có thể rất lớn.','Files may be very large.','文件可能很大。','ファイルが大きくなる場合があります。','파일이 커질 수 있습니다.']);
for(const line of `Chế độ nén|Compression mode|压缩模式|圧縮モード|압축 모드
Không nén|No compression|不压缩|圧縮なし|압축 안 함
Nén lossless|Lossless compression|无损压缩|可逆圧縮|무손실 압축
Nén thường|Standard compression|普通压缩|通常圧縮|일반 압축
Codec đầu ra|Output codec|输出编码器|出力コーデック|출력 코덱
Dung lượng dự kiến|Estimated size|预计大小|推定サイズ|예상 크기
Tốc độ dữ liệu|Bitrate|比特率|ビットレート|비트 전송률
Giữ nhiều chi tiết|More detail|更多细节|細部を優先|세부 묘사
Tệp nhỏ hơn|Smaller file|更小文件|容量を優先|작은 파일
Ước tính theo thời lượng và tốc độ dữ liệu. Kết quả thực tế có thể khác.|Based on duration and bitrate. Actual size may vary.|按时长和码率估算，实际大小可能不同。|時間とビットレートに基づく目安です。|길이와 비트 전송률을 기준으로 한 예상치입니다.
Đang chờ thời lượng tệp|Waiting for file duration|等待文件时长|再生時間を取得中|재생 시간 대기 중
Giảm khoảng|Target reduction|目标减小|削減目標|목표 감소율
Xoay trái|Rotate left|向左旋转|左回転|왼쪽 회전
Xoay phải|Rotate right|向右旋转|右回転|오른쪽 회전
Xem trước|Preview|预览|プレビュー|미리보기
Phát|Play|播放|再生|재생
Tạm dừng|Pause|暂停|一時停止|일시정지
Tua|Seek|跳转|シーク|탐색
Tắt âm xem trước|Mute preview|预览静音|プレビューを消音|미리보기 음소거
Bật âm xem trước|Unmute preview|开启预览声音|消音を解除|미리보기 소리 켜기
Giữ dữ liệu gốc, không nén lại. Có thể cắt lệch đôi chút.|Copies existing data without re-encoding. Cuts may be less precise.|直接复制，不重新编码。剪切可能偏移。|再圧縮せずコピー。カット位置がずれる場合があります。|재압축 없이 복사합니다. 자르는 위치가 달라질 수 있습니다.
Bỏ chỉnh sửa hình hoặc âm thanh để chép nguyên bản.|Clear picture or sound edits to copy the original.|清除编辑后才能复制原始数据。|編集を解除すると元のままコピーできます。|원본을 복사하려면 편집을 해제하세요.
Dành cho video web. Xử lý chậm hơn nhưng thường giữ chi tiết tốt hơn.|For web video. Slower, often retains more detail.|适合网络视频，较慢但通常保留更多细节。|ウェブ動画向け。低速ですが細部を保持しやすいです。|웹 영상용입니다. 느리지만 세부 묘사에 유리합니다.
Xử lý nhanh, lưu dưới dạng MP4.|Fast encoding in an MP4 file.|快速编码为 MP4。|高速に MP4 で保存。|MP4로 빠르게 저장합니다.
Âm thanh cho nhạc và giọng nói.|Audio for music and speech.|适合音乐和人声。|音楽や音声向け。|음악 및 음성용입니다.
Sau khi lưu, ứng dụng sẽ hiển thị dung lượng thực tế.|Actual size appears after saving.|保存后显示实际大小。|保存後に実際の容量を表示します。|저장 후 실제 크기가 표시됩니다.`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Đang mở tệp…|Opening file…|正在打开文件…|ファイルを開いています…|파일 여는 중…
Đang chạy FFmpeg|Running FFmpeg|正在运行 FFmpeg|FFmpeg 実行中|FFmpeg 실행 중
Đang đọc thông tin|Inspecting file|正在读取信息|情報を取得中|정보 읽는 중
Đang hủy…|Cancelling…|正在取消…|キャンセル中…|취소 중…
Chọn nơi lưu|Choose where to save|选择保存位置|保存先を選択|저장 위치 선택
Đã chạy|Elapsed|已用时间|経過時間|경과 시간
Đã ghi|Written|已写入|書き込み済み|기록됨
Trống trên máy|Device free|设备可用|端末の空き|기기 여유 공간
Còn khoảng|Time left|预计剩余|残り時間|남은 시간
Chưa có tiến triển mới trong|No progress update for|没有新进度|進捗更新なし|진행 정보 없음
giây|seconds|秒|秒|초
Chưa đủ chỗ cho bản sao trên bộ nhớ trong. Khi lưu, hãy chọn ổ khác có đủ chỗ.|Not enough internal space for a second copy. Choose a destination with enough space.|内部空间不足以保存副本，请选择其他位置。|コピー用の空き容量が不足しています。別の保存先を選んでください。|내부 공간이 부족합니다. 다른 저장 위치를 선택하세요.
Không đủ chỗ trống. Hãy giải phóng bộ nhớ hoặc giảm kích thước video.|Not enough space. Free up storage or reduce the video size.|空间不足，请释放空间或降低分辨率。|空き容量が不足しています。容量を確保するか解像度を下げてください。|저장 공간이 부족합니다. 공간을 확보하거나 영상 크기를 줄이세요.
Hãy chọn lại tệp bằng trình chọn tệp của Android.|Select the file again using the Android picker.|请用安卓文件选择器重新选择文件。|Android のファイル選択画面で再選択してください。|Android 파일 선택기에서 파일을 다시 선택하세요.
Android cấp quyền đọc và lưu cho từng tệp bạn chọn. Không cần bật quyền truy cập toàn bộ bộ nhớ.|Android grants access to each file you select. No all-files permission is needed.|Android 会为所选文件授予权限，无需所有文件访问权限。|選択したファイルだけにアクセスします。全ファイルへの権限は不要です。|선택한 파일에만 권한이 부여됩니다. 전체 파일 권한은 필요하지 않습니다.
Sao chép nhật ký|Copy log|复制日志|ログをコピー|로그 복사
Đã sao chép|Copied|已复制|コピー済み|복사됨
Nhật ký|Log|日志|ログ|로그`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
for(const line of `Chưa lưu tệp|File not saved|文件未保存|未保存です|저장되지 않음
Bỏ bản tạm|Discard|丢弃|破棄|삭제
Chọn nơi lưu khác|Choose another location|选择其他位置|別の保存先を選択|다른 위치 선택
Chọn nơi lưu khác mà không cần xử lý lại.|Choose another location without encoding again.|选择其他位置，无需重新编码。|再変換せずに保存先を変更できます。|다시 인코딩하지 않고 다른 위치에 저장하세요.`.split('\n')){
 const row=line.split('|');
 dictionary.set(row[0],row);
}
