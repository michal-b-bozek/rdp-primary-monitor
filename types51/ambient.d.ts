// SPDX-FileCopyrightText: 2026 Michał Bogusław Bożek
// SPDX-License-Identifier: MIT
// Ambient GJS / GNOME Shell types for the GNOME Shell 51 tsc run (tsconfig.gnome51.json; dev
// only, never shipped). Pinned to GNOME Shell 51 through the @girs/gnome-shell-51 alias.
// Kept out of types/: one program must never load both ambient files (see tsconfig.gnome51.json).
import '@girs/gjs'
import '@girs/gjs/dom'
import '@girs/gnome-shell-51/ambient'
import '@girs/gnome-shell-51/extensions/global'
