import { PanelOpenBtn, PanelCloseBtn, PanelClickOut, LangBtn, LangClickOut } from "../functions.js";

const openBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");
const panel = document.getElementById("slide-panel");
const overlay = document.getElementById("overlay");

const langBtn = document.getElementById("lang-btn");
const langMenu = document.getElementById("lang-menu");

PanelOpenBtn(panel, overlay, openBtn);
PanelCloseBtn(panel, overlay, closeBtn);
PanelClickOut(panel, overlay, openBtn);

LangBtn(langBtn, langMenu);
LangClickOut(langBtn, langMenu);
