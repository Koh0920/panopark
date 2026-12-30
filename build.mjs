import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
// Reuse the React instance paired with the restored ReactDOM runtime.
await build({entryPoints:['src/Board.tsx'],bundle:true,format:'esm',target:'es2022',
  outfile:'public/board.js',minify:true,legalComments:'inline',
  alias:{react:'./src/react.js'},external:['./_next/static/chunks/framework-D_rUT4EX.js'],
  banner:{js:'import {i as getReact} from "./_next/static/chunks/framework-D_rUT4EX.js";const React=getReact();'}})
await writeFile('public/board.css',(await Promise.all(['globals','atlas'].map(s=>readFile('src/'+s+'.css','utf8')))).join('\n'))
