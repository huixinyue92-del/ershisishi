$ErrorActionPreference = 'Stop'
$directory = 'D:\二十四食\全片连续动作_v1_20261201\v15节气短标题'
$preview = 'D:\二十四食\二十四食_全片动作修订_v3_交付\预览'
$original = Join-Path $preview '二十四食_完整版_v14_立春脸型修正.mp4'
$output = Join-Path $preview '二十四食_完整版_v15_节气短标题.mp4'
$pending = Join-Path $directory 'v15_output_pending.mp4'
$edges = @(200,1235,2420,3455,4070)

function Get-VideoStream([string]$file) {
    $probe = & ffprobe -v error -select_streams 'v:0' -show_streams -of json $file | Out-String | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0 -or $probe.streams.Count -ne 1) { throw "Could not read $file" }
    return $probe.streams[0]
}

function Get-AudioHash([string]$file) {
    $hash = & ffmpeg -nostdin -v error -i $file -map '0:a:0' -c:a copy -f hash -
    if ($LASTEXITCODE -ne 0) { throw "Could not read audio in $file" }
    return $hash.Trim()
}

$base = Get-VideoStream $original
if ($base.nb_frames -ne '4665' -or $base.r_frame_rate -ne '25/1' -or $base.width -ne 960 -or $base.height -ne 540) {
    throw 'Unexpected v14 preview format'
}
$sources = @('-i',$original)
$filters = @()
$pins = @()
for ($i = 1; $i -le 4; $i++) {
    $clip = Join-Path $directory ('title_patch_' + $i + '.mp4')
    $frames = $edges[$i] - $edges[$i - 1]
    $stream = Get-VideoStream $clip
    if ([int]$stream.nb_frames -ne $frames -or $stream.r_frame_rate -ne '25/1' -or $stream.width -ne 198 -or $stream.height -ne 282) {
        throw "Wrong crop or frame count in $clip"
    }
    $sources += @('-i',$clip)
    $filters += "[${i}:v]settb=1/25,setpts=N[p$i]"
    $pins += "[p$i]"
}
$filters += (($pins -join '') + "concat=n=4:v=1:a=0,setsar=1,format=yuva420p,geq=lum='p(X,Y)':cb='p(X,Y)':cr='p(X,Y)':a='255*min(1,min(X/14,Y/14))',settb=1/25,setpts=N+200[patch]")
$filters += "[0:v][patch]overlay=x=762:y=258:format=yuv420:eof_action=pass:repeatlast=0:enable='between(n,200,4069)'[out]"
& ffmpeg -nostdin -v error -y -filter_complex_threads 2 @sources -filter_complex ($filters -join ';') -map '[out]' -map '0:a:0' `
    -c:v libx264 -crf 15 -preset fast -pix_fmt yuv420p -c:a copy -movflags +faststart $pending
if ($LASTEXITCODE -ne 0) { throw 'Could not assemble the v15 preview' }
$check = Get-VideoStream $pending
if ($check.nb_frames -ne '4665' -or $check.r_frame_rate -ne '25/1' -or [double]$check.duration -ne 186.6) {
    throw 'v15 preview duration or frame rate changed'
}
if ((Get-AudioHash $pending) -cne (Get-AudioHash $original)) { throw 'Original audio packets changed' }
& ffmpeg -nostdin -v error -xerror -i $pending -f null NUL
if ($LASTEXITCODE -ne 0) { throw 'The complete v15 render failed to decode' }
Move-Item -LiteralPath $pending -Destination $output -Force
Get-Item -LiteralPath $output | Select-Object Name,Length
