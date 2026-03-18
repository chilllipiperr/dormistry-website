[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$products = @(
    @{ filename="assets/p1.jpg"; url="https://image.pollinations.ai/prompt/minimalist%20white%20foldable%20desk%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=801" },
    @{ filename="assets/p2.jpg"; url="https://image.pollinations.ai/prompt/aesthetic%20matte%20white%20electric%20kettle%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=802" },
    @{ filename="assets/p3.jpg"; url="https://image.pollinations.ai/prompt/sage%20green%20portable%20clip-on%20fan%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=803" },
    @{ filename="assets/p4.jpg"; url="https://image.pollinations.ai/prompt/round%20warm%20glowing%20bedside%20lamp%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=804" },
    @{ filename="assets/p5.jpg"; url="https://image.pollinations.ai/prompt/white%20power%20strip%20charging%20dock%20minimalist%20studio%20photography%20beige%20background?width=400&height=400&nologo=true&seed=805" },
    @{ filename="assets/p6.jpg"; url="https://image.pollinations.ai/prompt/beige%20fabric%20bluetooth%20cube%20speaker%20studio%20photography%20white%20background?width=400&height=400&nologo=true&seed=806" },
    @{ filename="assets/p7.jpg"; url="https://image.pollinations.ai/prompt/white%20makeup%20mirror%20led%20ring%20studio%20photography%20front%20view?width=400&height=400&nologo=true&seed=807" },
    @{ filename="assets/hero.jpg"; url="https://image.pollinations.ai/prompt/cozy%20organized%20dorm%20desk%20setup%20macbook%20lamp%20plant%20minimalist%20beige%20aesthetic%20studio?width=800&height=500&nologo=true&seed=808" }
)

if (-not (Test-Path -Path "assets")) {
    New-Item -ItemType Directory -Force -Path "assets" | Out-Null
}

foreach ($p in $products) {
    Write-Host "Downloading $($p.filename)..."
    try {
        # Using .NET WebClient for better reliability in some environments compared to Invoke-WebRequest
        $webClient = New-Object System.Net.WebClient
        $webClient.DownloadFile($p.url, (Join-Path $PWD $p.filename))
        Write-Host "Success: $($p.filename)"
    } catch {
        Write-Host "Failed to download $($p.filename): $_"
    }
}
Write-Host "Done."
