# Vercel oturumunu, GitHub'a push ettigin Kaysia hesabina gecirir.
# Calistir: powershell -ExecutionPolicy Bypass -File .\scripts\vercel-kaysia.ps1
# Tarayicida kaysia.store@gmail.com / GitHub kaysia-store sec.

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

Write-Host "Simdiki Vercel hesabi:"
vercel whoami

Write-Host ""
Write-Host "Bu hesaptan cikiliyor."
vercel logout

Write-Host ""
Write-Host "Giris aciliyor. Tarayicida Kaysia hesabini sec: kaysia.store@gmail.com"
vercel login kaysia.store@gmail.com

Write-Host ""
Write-Host "Yeni hesap:"
vercel whoami

Write-Host ""
Write-Host "Proje bu hesapta aciliyor ve GitHub deposuna baglaniyor."
vercel project add pusulatente
vercel link --yes --project pusulatente
vercel git connect https://github.com/kaysia-store/pusulatente.git

Write-Host ""
Write-Host "Bitti. Bundan sonra yayinlar kaysia-store/pusulatente deposuna push edince cikar."
