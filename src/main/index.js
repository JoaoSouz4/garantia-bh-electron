import { app, shell, BrowserWindow, ipcMain, screen } from 'electron'
import { join, dirname } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import icon from '../../resources/icon.png?asset'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
let serverProcess

function createWindow() {
  const { height } = screen.getPrimaryDisplay().workAreaSize
  const mainWindow = new BrowserWindow({
    width: 600,
    height: height ,
    resizable: false,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => mainWindow.show())

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

function getServerPath() {
  return is.dev
    ? join(process.cwd(), 'server', 'server.exe')
    : join(process.resourcesPath, 'server', 'server.exe')
}

function startLocalServer() {
  return new Promise((resolve, reject) => {
    const exePath = getServerPath()
    console.log('>> Procurando server.exe em:', exePath)

    serverProcess = spawn(exePath, [], {
      cwd: dirname(exePath),
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe']
    })

    serverProcess.on('error', reject)

    serverProcess.stdout.on('data', (data) => {
      const text = data.toString()
      console.log('[server]', text)

      if (text.includes('Server is running')) {
        resolve(true)
      }
    })

    serverProcess.stderr.on('data', (data) => {
      console.error('[server error]', data.toString())
    })

    serverProcess.on('exit', (code) => {
      console.log(`server.exe saiu com código: ${code}`)
    })

    // fallback caso nunca apareça a frase esperada
    setTimeout(() => resolve(true), 3000)
  })
}

app.whenReady().then(async () => {
  electronApp.setAppUserModelId('com.electron')
  app.on('browser-window-created', (_, window) => optimizer.watchWindowShortcuts(window))
  ipcMain.on('ping', () => console.log('pong'))

  try {
    const ok = await startLocalServer()
    if (ok) createWindow()
  } catch (err) {
    console.error('Erro ao iniciar servidor:', err)
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('before-quit', () => {
  if (serverProcess) serverProcess.kill()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})



