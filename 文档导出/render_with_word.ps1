$ErrorActionPreference = 'Stop'
$workspaceRoot = Split-Path -Parent $PSScriptRoot
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$word.AutomationSecurity = 3
$tasks = @(
    @{ File = '二十四食_最新成片分镜脚本_6分24秒.docx'; Folder = '最新成片_排版检查' },
    @{ File = '二十四食_分镜脚本_v3_完整人物动作.docx'; Folder = '原始分镜_排版检查' }
)
try {
    foreach ($task in $tasks) {
        $inputPath = Join-Path $workspaceRoot $task.File
        $outputFolder = Join-Path $PSScriptRoot $task.Folder
        New-Item -ItemType Directory -Force -Path $outputFolder | Out-Null
        $pdfPath = Join-Path $outputFolder 'preview.pdf'
        $document = $null
        try {
            $document = $word.Documents.Open($inputPath, $false, $true)
            $document.Fields.Update() | Out-Null
            $document.Repaginate()
            $pageCount = $document.ComputeStatistics(2)
            $document.ExportAsFixedFormat($pdfPath, 17)
            $records = @()
            for ($index = 1; $index -le $document.Paragraphs.Count; $index++) {
                $paragraph = $document.Paragraphs.Item($index)
                $text = $paragraph.Range.Text.Trim()
                if ($text -match '^(OP\d+|JQ\d+[ABC]|END\d+)\s+\d\d:') {
                    $lastIndex = [Math]::Min($index + 5, $document.Paragraphs.Count)
                    $lastRange = $document.Paragraphs.Item($lastIndex).Range.Duplicate
                    $lastRange.Collapse(0)
                    $records += @{ Mirror = $text; StartPage = $paragraph.Range.Information(3); EndPage = $lastRange.Information(3) }
                }
            }
            $report = @{ File = $task.File; Pages = $pageCount; ShotRecords = $records }
            $report | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $outputFolder 'pagination.json') -Encoding UTF8
            Write-Output "$($task.File): $pageCount pages"
        }
        finally {
            if ($null -ne $document) { $document.Close(0) }
        }
    }
}
finally {
    $word.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
}
