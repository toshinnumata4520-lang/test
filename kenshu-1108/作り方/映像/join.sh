# 「これまで」→レオは映像と音を0.8秒重ねて切り替え、あとは順につなぐ
set -e
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
OFF=$(python3 -c "print(round($D-1.0,3))")
ffmpeg -loglevel error -y -i "$1" -i "$2" -i "$3" -i "$4" -i "$5" -i "$6" -filter_complex "[0:v][1:v]xfade=transition=fadeblack:duration=1.0:offset=$OFF[v01];[0:a][1:a]acrossfade=d=1.0[a01];[v01][a01][2:v][2:a][3:v][3:a][4:v][4:a][5:v][5:a]concat=n=5:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 20 -preset medium -c:a aac -b:a 160k -movflags +faststart "$7"
