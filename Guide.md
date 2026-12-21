# Prism Files

Extract the ZIP and double-click PrismFiles.exe on 64-bit Windows 11. The app uses the Windows .NET Framework and runs without an installer or administrator access. It leaves Windows File Explorer and your file associations in place. This local build is unsigned.

## Immersive Gallery

Gallery opens in a continuous layout that follows your Prism theme. Navigation, search and file commands stay visible. Click **Immersive** beside the three dots or press **F11** to switch views. In a narrow window the button shows just its expand or collapse icon. Prism remembers your choice. Click a year to jump to it, drag along the right edge to browse dates, or use the wheel to scroll. Select a picture and press **Space** for Quick Look.

Gallery watches Pictures, the Windows Screenshots folder and Game Bar Captures for saved images. Try **Win+PrtScn** or save a snip with **Win+Shift+S**. Clipboard-only captures stay off the timeline until saved. New pictures appear at the top in the default sort. If you are browsing older images, Prism keeps your place.

## Detach a tab

With two or more tabs open, drag a tab away from the tab strip and release it to open that tab in its own Prism window. Press **Escape** before releasing to cancel. You can also right-click a tab and choose **Move tab to new window**. The new window keeps the history, search and view of the tab. Private tabs remain private and Vault requires a fresh unlock. Dragging the only tab moves the current window.

## Prism tools

Open **Tools** in the sidebar or press **Ctrl+U**. **Smart Search** and **File Shelf** are the first two tiles. These commands work in Prism view.

| Shortcut | What it does |
| --- | --- |
| Space | Quick Look for a selected item. Press Escape to close the preview. |
| Ctrl+B | Open the file shelf in your destination folder. |
| Ctrl+J | Show or close the second folder pane. |
| F2 | Rename a selection. Select several files to preview a batch rename. |
| Ctrl+I | Start or end private browsing. |
| F12 | Lock Vault and minimize Prism while the app has focus. |

### Collect and organize

- **File Shelf** holds references for this session. Drop files on **Tools** in the sidebar or on the **File Shelf** tile, or choose **Add to file shelf** from the right-click menu. Press Ctrl+B and drag from the shelf into a folder, or use **Copy here** or **Move here**. The shelf and Clipboard History stay open while you browse.
- **Clipboard history** keeps the last 30 groups of files copied or cut in this Prism session. Choose a group to copy again or add to the shelf. It does not read system clipboard history.
- **Split screen** lets you enter a second path, jump to a folder, swap sides and copy between folders. Open ordinary folders on both sides for transfers.
- **Bulk rename** supports prefixes, suffixes, case-sensitive replacements and numbering. Read the preview and check for conflicts before applying.
- **Compress to ZIP** is available on the toolbar and in the right-click menu. Select one or more files or folders. Prism saves the archive beside the first selected top-level item, preserving folder names, nested contents and empty folders. It adds a number if the name already exists. Vault storage and nested links are skipped.
- **ZIP extraction** is available through **Extract all** when you open a ZIP in Prism. Dropping ZIP files into a folder also prompts you to extract them. Choose extraction to unpack each archive into a new folder, or decline to copy the archives. Shift-drag moves them. Limits apply to entry count and uncompressed size.
- **Folder rules** can watch one folder per window for new arrivals and sort by type, month, topic or custom extensions. Choose a destination subfolder for a custom rule. Watching ends when the window closes or you switch browsing modes. See Automatic organization below.

### Storage visualizer

Choose **Explore** on Home to scan the Windows drive. The Home card shows used and free space without scanning folder contents. On smaller windows, choose **Storage visualizer** beside Quick access. Open the tool from a folder with **Ctrl+U** to scan just that folder. Use **Browse** to change locations or **Stop** to cancel a scan.

- **Bubbles** is the default. Hover for names and sizes. Drag and release a bubble to bounce it off the others. Bubbles settle near their original positions. Dragging only changes the view.
- Click a folder to explore its contents, click a file to reveal it, or double-click a row in the list. The up arrow returns to the parent folder.
- Choose **Blocks** for a proportional rectangular map. Prism remembers the view you choose. Bubble sizes have a minimum for grabbing and a maximum to leave room to move. See the list for percentages rounded to one decimal place.
- Large folders show the largest 42 bubbles or 120 blocks at a time. Click **Other items** for the next group, then **Largest items** to return. Empty files remain in the list.
- The scan adds up file lengths. It excludes Vault storage, hidden and system items, links, offline files and unreadable entries. These totals can differ from the used space reported by Windows.

### Preview and playback

**Quick Look** previews pictures, text, supported Office documents, PDFs, ZIP contents, folders and media. For unsupported files it shows details and a sample of the bytes. **Media player** supports a playlist, repeat, volume, a three-band equalizer and a floating picture-in-picture window. Double-click a track to play it. Space toggles playback in the player. Audio uses the Windows default output device. File support depends on installed Windows codecs.

### Time Machine

Right-click a file and choose **Time Machine** to save a version, or open it from Tools. Outside private browsing, Studio saves a version before replacing an original. Select an entry and choose **Restore a copy** to recover it under a new name. Only saved versions are recoverable. Edits in other apps are not captured automatically.

Versions use disk space until you remove them. They are encrypted for the current Windows account in %LOCALAPPDATA%\PrismFiles\Versions and separate from Vault. Moving a file to Vault does not protect older snapshots with your Vault passcode. Remove any snapshots you no longer want. Keep an independent backup for drive failure or account loss.

### Private browsing and panic button

Private browsing uses separate tabs and temporary collections, skips Prism recent items and clipboard history, and disables Time Machine. Press Ctrl+I again to return to regular tabs. File changes still apply. Windows, the system clipboard, other applications and network services can retain activity.

Press F12 in Prism or use the conceal button on the title bar to lock Vault, leave private browsing, close the player, reset browsing tabs to Home and minimize the window. This shortcut works inside Prism. Windows dialogs may handle keys themselves. Reopening an editor may show its content again.

## Prism Studio

Choose **Studio** below Vault, or right-click a supported file in Prism view. **Ctrl+E** edits the selection. Select several videos or several PDFs to merge them. The three-dot menu also opens Studio. Restore a file from Vault before editing it.

Each Studio card opens a separate Prism Files picker. **Personal folders** includes the six standard folders and your pinned folders. Choose **This PC** for local fixed drives, or browse a location on the left. Folders remain available for navigation. Only compatible files appear. Ctrl+click selects multiple videos or PDFs.

Choose an output format, then choose **Export** or press **Ctrl+S**.

- **Export as a copy** opens a separate Prism Files window in the source folder. It shows folders and files matching the selected output type. Double-click a folder, choose a location on the left, or press **Ctrl+L** to enter a path. Use **New folder** to create a destination or **Ctrl+F** to filter the current folder. Enter a new name and choose **Export**. Prism adds the extension and keeps existing files intact.
- **Export as original** writes in the source format and asks before replacing the file. For merged videos or PDFs, it replaces the first source. The editor closes after replacement. Time Machine saves the previous contents outside private browsing. Replacement is unavailable when the editor cannot write the original format.

Studio processes files locally using Windows components. Available inputs depend on installed codecs and OCR languages.

- **Photos**. Drag a rectangle and choose **Crop selection** or **Erase object**. Leave a margin around the object. The eraser estimates lines, colors and texture from outside the selection. It works best on small objects against continuous backgrounds. Use Undo and try a tighter selection if an edge looks wrong. Turn on **Lock proportions** to keep the aspect ratio while changing either dimension. Click **Resize in pixels** to apply. Apply brightness and filters with **Apply filter**. Scroll down for auto-enhance, text recognition, background removal, blur and smart cropping. These tools use local image analysis. The background tool learns border colors and works best with a distinct subject. Reduce sensitivity if too much is removed. Undo before trying again. PNG keeps transparency. Photo editing uses one frame, up to 50 megapixels and 16,384 pixels per side.
- **Video**. Use the playhead and **Set start** and **Set end**, or type times in seconds. Add videos, choose a clip in the list, change its speed or position with the controls and preview it. Export combines all clips in order at 30 fps, fitted to the dimensions of the first clip. MP4 uses H.264. WMV is also available.
- **Audio**. Select a range and adjust pitch in semitones, speed, volume and reverse. **Preview effects** plays the processed selection. Pause stops it. Output is stereo at 44.1 kHz. Each clip with sound must fit within 30 minutes both before and after speed changes. Large clips can require substantial memory.
- **Text & code**. Choose a syntax mode, edit, undo and use Ctrl+F to search. Text and source outputs use UTF-8. The editor accepts text files up to 8 MB and extracts text from DOCX, ODT and RTF. Converting documents drops styles, images and layout. Large files start in plain text mode.
- **PDF**. Draw on a page with a pen or highlighter. Choose **Sign by hand** and draw your signature, then **Select & move** to position or resize it. Add PDFs, move pages or remove them before exporting. Handwritten signatures are visual marks. PDF exports flatten pages into images, so selectable text, forms, links and digital signatures are lost. PNG saves only the displayed page.
- **Converter**. Open a source and choose a compatible output. The converter handles the format families below. Check recognized text before relying on it.

| Input | Output options |
| --- | --- |
| Photo, including AVIF | PNG, JPG, WebP, BMP, TIFF, GIF, ICO, JPEG XR (JXR), PDF or recognized text in TXT, DOCX, RTF or HTML |
| Video | MP4, WMV, animated GIF up to 30 seconds, first frame in PNG or JPG, or the soundtrack in an audio format |
| Audio | WAV, MP3, M4A, AAC or WMA |
| Text, source code or document | TXT, DOCX, RTF, HTML or PDF |
| PDF | Selected page in PNG or JPG, multipage TIFF, or recognized text in TXT or DOCX |

For **AVIF** images, right-click the file and choose **Convert file…**. Pick a compatible format and use **Export as a copy**. The original stays intact. Prism reads the first still frame using Windows image codecs. If AVIF decoding is unavailable, check that AV1 Video Extension and HEIF Image Extensions are installed. Text exports require readable text and a Windows OCR language. WebP exports are lossless and can be large.

## Smart search, summaries and tags

Select **Tools > Smart Search** or press **Ctrl+Shift+F**. You can also type in the regular search box and press **Ctrl+Enter**. Plain Enter still searches filenames. Choose a location to narrow the search. Results appear while the scan runs. Select **Stop** to keep the matches so far.

- Try “a blue landscape photo from last week”, “a PDF containing invoice” or “videos over 10 MB”. Double quotes search for literal phrases. Dates use the last modification time. Search combines file properties, keywords, topic tags, a small set of synonyms, and recognized text. Visual matching uses dominant colors and orientation. It cannot identify arbitrary objects or people.
- Select **Summary & tags** on a result or right-click an ordinary file in Prism. The Details pane also displays automatic tags. Prism chooses key sentences locally with TextRank. It uses file properties for media without readable text. It does not transcribe recordings. Tags are computed on demand and cached in memory without changing the source.
- Text search supports text and code, DOCX, ODT, RTF, and basic text from PPTX and XLSX. Windows OCR reads supported pictures and the first 40 pages of PDFs. Accuracy depends on the image and installed OCR languages. Content analysis uses up to 500,000 characters, with sentence ranking based on the first 65,000. Text input is limited to 8 MB. Pictures, PDFs and slide or spreadsheet archives above 120 MB use metadata only.
- Search and Studio skip Vault storage, hidden or system items, links and offline files. Results are capped at 10,000. Large OCR searches may take time.

## Automatic organization

Open a folder in Prism view and choose **… > Auto-organize folder** or right-click the folder. Choose file type, modification month or automatic topic tags. Topic sorting falls back to file type if no topic is recognized.

- For existing files, review the proposed destinations, Ctrl+click to exclude rows, then confirm **Move selected**. Only files directly inside that folder are moved. Conflicts, protected files and common executable types are skipped. Links in other programs may break.
- To sort new arrivals, choose **Watch new files** and confirm. This monitors one folder per Prism window until you stop it in the sidebar or close the window. It handles newly created photos, videos, audio, documents and archives after their size and modification time settle. It skips temporary downloads, source code, other file types and subfolders. Check that a file is complete before relying on it.
- **… > Undo organization** attempts to return the latest group and subsequent watched moves. It stops watching and skips changed files or conflicting paths. Created folders remain in place. Undo history is held in memory for this window.

## Appearance

Open **Settings** and choose a swatch under **Accent color**. Purple is the default. Red, orange, yellow, green, blue and black are also available. The accent applies immediately and stays selected when you switch themes or reopen Prism. Folder and file-type colors stay distinct.

## Sharing files

Select one or more files and click **Share via Windows** in the toolbar or right-click menu. Pick the app or recipient in the Windows share panel. Prism passes the selected files as read-only attachments. You can dismiss the panel without sending. If Windows sharing is unavailable, Prism offers to retry, copy the selection to the clipboard, copy paths or choose a shared folder. Compress folders to ZIP to send them as a single file.

## Getting around

In a Prism file or folder picker, press **Ctrl+L** to enter a path, **Ctrl+F** to filter the current folder or **Escape** to cancel. Double-click folders to navigate. In a folder picker, select a subfolder or leave the list unselected to choose the current location.

- Double-click a file or folder. Middle-click a sidebar shortcut to open a tab. Expand the arrow beside a drive to see subfolders.
- Drag from blank space across files to select them. Hold Shift to add or Ctrl to toggle. Press Escape to cancel. Drag a selected icon or filename to transfer the group.
- Drop files or folders onto subfolders, tabs, sidebar locations, Quick access cards, drives, the Up arrow, address bar folders, split panes or another Prism window. Prism copies by default. Hold **Shift** while dragging to move. You can also drag to and from other Windows apps that accept file drops.
- In a regular folder, drag within the main grid to position items in open cells or swap occupied cells. In Details, drop above or below another file to reorder. Drop on a folder to transfer into it. Hold **Ctrl** to duplicate in place. Manual layouts are kept by folder, view and grid page in the current tab. Use **Sort** to reset. Clear any search or filter before arranging.
- Drop on **Favorites** to bookmark, **Gallery** to transfer into Pictures, **Tools** to collect, or **Studio** to edit supported files. Dropping on **Recycle Bin** asks for confirmation. Right-click items for more actions, or use the three dots on a row.
- Press Ctrl+L to enter a path, Ctrl+F to search, and Enter to start the search. A folder search includes subfolders. Home searches pinned locations. This PC searches fixed drives. You can use patterns such as *.wav.
- Use Ctrl+T and Ctrl+W to open and close tabs. Alt+Left and Alt+Right go through history. Alt+Up goes to the parent folder.
- **Cut** (Ctrl+X) dims the selected items. Open a destination and press Ctrl+V or right-click a folder and choose **Paste into folder**. Files stay in place until you paste. Press Escape to cancel a pending cut. Use Ctrl+C to copy instead.
- Use Ctrl+Shift+N for a new folder, F2 to rename and Delete for a confirmation prompt. Windows may permanently delete items when the Recycle Bin is unavailable.
- Press Alt+P to see details and previews. Use Ctrl+mouse wheel to switch between details and grid layouts. Select the moon or sun to switch themes.
- **Ctrl+N** opens another Prism Files window at the current location. In a folder, you can also use **View > Open in new Prism window**. **Recycle Bin** and **Network** open in Prism with their own actions. Restore a deleted item or confirm a permanent deletion. Network lists mapped drives and devices Windows discovers. Choose **Connect to a share** to enter a path such as `\\server\share`.

## Vault

Vault uses the existing encrypted storage and passcode from earlier versions of Prism. Select **Vault** under Favorites and enter the same six digits twice. Choose a code that is hard to guess. Keep it safe. **There is no forgotten-code reset.** You need both this Windows account on this PC and the passcode. Restore your files before changing computers, resetting Windows or removing Prism's local data.

- Right-click **Vault** in the sidebar and choose **Add files**, or use **Add files** inside Vault. A separate Prism Files window lets you browse and select files. Use Ctrl+click or Shift+click to choose multiple files, then select **Continue**. Unlock the Vault if prompted and confirm the move. You can also drag files to Vault or right-click a file and choose **Move to Vault**. This moves individual local files. It does not hide entire folders.
- Prism stores the encrypted contents, names and original locations in %LOCALAPPDATA%\PrismFiles\Private. It checks the encrypted copy against the original before removing that original from its folder. Windows encrypts the data for your account. A six-digit passcode provides limited protection against someone with control of that account. Keep an independent protected backup of important files.
- Vault files disappear from regular Prism folders, Gallery, Favorites and search. **Show hidden items** does not reveal them. Windows may still show encrypted storage, previously cached thumbnails, or recent shortcuts. Other copies and backups are separate. Moving files out of a synced folder may also remove them on other devices.
- Select an item in Vault to preview supported photos and small text files in memory. Choose **Restore** for the original folder, or **Restore to…** to pick another location. Existing names are never overwritten. Restore a file before opening it in another app.
- **Lock**, Escape, minimizing, switching away from Vault and two minutes of inactivity lock the view. **Change passcode** requires the existing code. Five failed attempts trigger a short delay.
- Linked, online-only, read-only and protected files or files with unsupported data streams stay in place. Windows download security markers are preserved.

## Remove Duplicates

1. Open a folder and select **… > Remove Duplicates** next to View. In Prism view you can also right-click the folder, a sidebar shortcut, or blank space inside a folder. Right-clicking a file targets its containing folder.
2. Check the folder path and the files marked **Keeping**. The scan covers all eligible files directly in that folder, even when search results are filtered. It leaves subfolders alone.
3. Use **Keep this** to change the chosen original or **Skip group** to leave the group alone. Prism favors names without copy markers, then the earliest creation time. Identical contents alone cannot establish which file was created first.
4. Choose **Move to Recycle Bin** to confirm. Cancel closes the review without making changes. Stop during cleanup leaves already recycled files in the bin.

The scan matches file contents across names and extensions. Prism compares the files byte for byte again before recycling. It skips empty, hidden, system, read-only, offline, linked, changed or inaccessible files. Recycling is limited to local fixed drives. When Windows offers only permanent deletion, Prism refuses the operation. Review any skipped or unconfirmed files in the result. To recover a recycled copy, open Recycle Bin and choose Restore.

## Scope

Prism is an independent file manager. Folder browsing and file selection use Prism windows. Windows still handles app associations, Open With, Properties and sharing. The embedded Windows shell view has been removed. Prism view does not implement a general undo history, indexed content search, or every Windows layout. Search and Gallery show up to 10,000 matches. Regular grid pages show 150 items each. Immersive Gallery scrolls continuously. Home uses Windows recent shortcuts and supplements a short list with recently modified files from pinned folders.

Settings, favorites and custom pins are saved locally in %LOCALAPPDATA%\PrismFiles\preferences.txt.
