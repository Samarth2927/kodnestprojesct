# How to run the app

## If you see: "running scripts is disabled on this system"

PowerShell is blocking `npm`. Use one of these:

### Option A – Use Command Prompt (no admin needed)

1. Press `Win + R`, type `cmd`, Enter.
2. Run:
   ```bat
   cd /d "c:\Users\ASUS\OneDrive\Desktop\inondhkod"
   npm run dev
   ```
3. Open http://localhost:3000 in your browser.

### Option B – Use the batch file

1. In File Explorer go to: `c:\Users\ASUS\OneDrive\Desktop\inondhkod`
2. Double-click **dev.bat**
3. When the server is ready, open http://localhost:3000 in your browser.

### Option C – Enable scripts in PowerShell (once per PC)

1. Open **PowerShell as Administrator** (right-click → Run as administrator).
2. Run:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine
   ```
3. Confirm with `Y`. After that, `npm run dev` will work in any PowerShell.

---

## If you see: "Failed to load SWC binary" or "not a valid Win32 application"

1. **Close all other terminals** that might be running `npm` or `node`, then try again.
2. **Use dev.bat** – it stops any existing Node process first, then starts the app (double‑click from the project folder).
3. **Install Visual C++ Redistributable** (required for the SWC binary on Windows):  
   https://aka.ms/vs/17/release/vc_redist.x64.exe  
   Install it, restart the terminal, then run the app again.
4. **Clean reinstall** (if it still fails):
   ```bat
   cd /d "c:\Users\ASUS\OneDrive\Desktop\inondhkod"
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   node node_modules\next\dist\bin\next dev
   ```

---

**Important:** Run from the **project root** (`inondhkod`), not from the `app` folder.
