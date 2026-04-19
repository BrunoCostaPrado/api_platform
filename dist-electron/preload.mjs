"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
});
electron.contextBridge.exposeInMainWorld("api", {
  getCollections: () => electron.ipcRenderer.invoke("store:get-collections"),
  setCollections: (collections) => electron.ipcRenderer.invoke("store:set-collections", collections),
  getActiveRequestId: () => electron.ipcRenderer.invoke("store:get-active-request-id"),
  setActiveRequestId: (id) => electron.ipcRenderer.invoke("store:set-active-request-id", id),
  executeRequest: (request) => electron.ipcRenderer.invoke("http:execute", request)
});
