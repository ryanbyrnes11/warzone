# WAR ZONE 2026 - ZIPS WAR Predictions Game

An interactive over/under prediction game for 2026 MLB ZIPS WAR projections.

## 🚀 Deploy to Vercel (Easiest Method)

### Option 1: Vercel Dashboard (No Command Line Required)

1. **Create a Vercel account** at https://vercel.com (free)
2. **Click "Add New Project"**
3. **Import from Git:**
   - Upload this entire folder to GitHub first, OR
   - Use the "Deploy from local directory" option if available
4. **Configure:**
   - Framework Preset: **Vite**
   - Root Directory: `./` (default)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Click Deploy!**

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to this directory
cd war-zone-app

# Deploy
vercel
```

Follow the prompts and your app will be live!

## 📦 Local Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open http://localhost:5173 in your browser.

## 🎮 How to Play

1. Each player enters their name
2. Make over/under predictions for each player's projected WAR
3. Predictions are shared across all users
4. At the end of the 2026 season, the person with the most correct predictions wins!

## 📊 Features

- **Persistent Storage**: All predictions sync across users
- **Live Leaderboard**: See who's made the most picks
- **Community Stats**: View over/under consensus for each player
- **Mobile Friendly**: Works on all devices

## 🔧 Technical Details

- Built with React + Vite
- Uses Tailwind CSS for styling
- Lucide React icons
- Persistent storage via window.storage API

## 📝 Note

The sample data includes 20 top projected players for 2026. You can easily update the player list in `src/App.jsx` with actual ZIPS data when it becomes available.
