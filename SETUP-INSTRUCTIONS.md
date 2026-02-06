# Quick Setup Instructions for MX Legal Aid Website

## Step 1: Install Node.js (if not already installed)

If you don't have Node.js installed:
1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation by opening a terminal and typing: `node --version`

## Step 2: Navigate to the Project Folder

Open PowerShell or Command Prompt and navigate to the project:

```powershell
cd "C:\Users\hboog\Downloads\MX Legal Aid"
```

## Step 3: Install Dependencies

Run the following command to install all required packages:

```powershell
npm install
```

This will take a few minutes to download and install all dependencies.

## Step 4: Start the Development Server

Once installation is complete, start the development server:

```powershell
npm run dev
```

## Step 5: View the Website

The terminal will show a local URL (typically `http://localhost:5173`)

Open your web browser and visit that URL to see your website!

## Testing on Mobile

To test the mobile carousel features:

1. Open the website in your browser
2. Open Developer Tools (F12 or right-click → Inspect)
3. Click the device toolbar icon (or press Ctrl+Shift+M)
4. Select a mobile device from the dropdown
5. Scroll through the carousels to see the progressive dots in action

## Making Changes

- All components are in the `src/components/` folder
- Edit any `.jsx` file to make changes
- The browser will automatically refresh when you save changes
- No need to restart the server!

## Building for Production

When you're ready to deploy the website:

```powershell
npm run build
```

This creates optimized files in the `dist` folder that you can upload to your web hosting.

## Common Issues

### "npm is not recognized"
- Node.js is not installed or not in your PATH
- Solution: Reinstall Node.js and restart your terminal

### Port already in use
- Another application is using port 5173
- Solution: Close other development servers or the command will suggest an alternative port

### Changes not showing
- Browser cache might be outdated
- Solution: Hard refresh with Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## Need Help?

Check the main README.md for more detailed information about the project structure and customization options.

