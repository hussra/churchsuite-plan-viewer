// ChurchSuite Plan Viewer
// Copyright (C) 2025 Richard Huss
//
// This program is free software: you can redistribute it and/or modify it
// under the terms of the GNU General Public License as published by the Free
// Software Foundation, either version 3 of the License, or (at your option)
// any later version.
//
// This program is distributed in the hope that it will be useful, but WITHOUT
// ANY WARRANTY; without even the implied warranty of  MERCHANTABILITY or
// FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for
// more details.
//
// You should have received a copy of the GNU General Public License along with
// this program.  If not, see <http://www.gnu.org/licenses/>.

import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
    // Messages from left renderer to main process
    selectPlan: (planId) => ipcRenderer.invoke('selectPlan', planId),
    selectLayout: (layoutId) => ipcRenderer.invoke('selectLayout', layoutId),
    exportPDF: () => ipcRenderer.invoke('exportPDF'),
    refresh: () => ipcRenderer.invoke('refresh'),
    editLayouts: () => ipcRenderer.invoke('editLayouts'),
    getLayouts: () => ipcRenderer.invoke('getLayouts'),
    leftRendererStartupComplete: () => ipcRenderer.invoke('leftRendererStartupComplete'),

    getGlobalSetting: (key) => ipcRenderer.invoke('getGlobalSetting', key),
    setGlobalSetting: (key, value) => ipcRenderer.invoke('setGlobalSetting', key, value),
    login: () => ipcRenderer.invoke('login'),
    logout: () => ipcRenderer.invoke('logout'),
    getAuthState: () => ipcRenderer.invoke('getAuthState'),
    openAuthHelpLink: () => ipcRenderer.invoke('openAuthHelpLink'),

    isLoggingAvailable: () => ipcRenderer.invoke('isLoggingAvailable'),
    showLogLocation: () => ipcRenderer.invoke('showLogLocation'),

    getLayoutSetting: (key) => ipcRenderer.invoke('getLayoutSetting', key),
    setLayoutSetting: (key, value) => ipcRenderer.invoke('setLayoutSetting', key, value),

    dragbarMoved: (width, finished) => ipcRenderer.invoke('dragbarMoved', width, finished),
    getWindowWidth: () => ipcRenderer.invoke('getWindowWidth'),

    getPlatform: () => ipcRenderer.invoke('getPlatform'),

    // Messages from main process to left renderer
    onSetConnected: (callback) => ipcRenderer.on('setConnected', (_event, value) => callback(value)),
    onSetAuthState: (callback) => ipcRenderer.on('setAuthState', (_event, value) => callback(value)),
    onSetPlans: (callback) => ipcRenderer.on('setPlans', (_event, value) => callback(value)),
    onsetLayouts: (callback) => ipcRenderer.on('setLayouts', (_event, value) => callback(value)),
    onSetLayout: (callback) => ipcRenderer.on('setLayout', (_event, value) => callback(value)),
    onSetWidth: (callback) => ipcRenderer.on('setWidth', (_event, value) => callback(value))
})