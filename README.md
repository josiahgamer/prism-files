# Prism Files for Windows 11

[Download the portable Windows x64 build](./PrismFiles-Windows-x64.zip?raw=1) · [Read the user guide](./Guide.md)

Prism Files combines a tabbed file manager with photo, video, audio, code and PDF editors. Extract the ZIP and open PrismFiles.exe. This build is unsigned. Review the guide before moving files into Vault.

## Website

This repository contains the GitHub Pages site, screenshots, guide and a portable binary distribution. App source is separate.

Publish the files in this directory at the root of the main branch. In Settings → Pages choose Deploy from a branch and select main and / (root). The site uses relative URLs and has no build step. Open index.html locally for a preview.

## Release checklist

- Refresh the screenshots with sample files and review them for personal information.
- Package PrismFiles.exe and Guide.md into PrismFiles-Windows-x64.zip. Verify the extracted executable against the intended build.
- Update the date, ZIP size and SHA-256 in index.html. Run Get-FileHash .\PrismFiles-Windows-x64.zip in PowerShell.
- After deployment, check the app tour, open the FAQ and compare a fresh download with the published hash.
