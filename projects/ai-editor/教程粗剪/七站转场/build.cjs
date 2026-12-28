const esbuild=require('esbuild'),fs=require('fs'),path=require('path');
const folder=__dirname;
const js=esbuild.buildSync({entryPoints:[folder+'/player.js'],bundle:true,write:false,format:'iife',target:'es2020',nodePaths:[__dirname+'/node_modules'],minify:true}).outputFiles[0].text;
const license=fs.readFileSync(__dirname+'/node_modules/three/LICENSE','utf8');
fs.writeFileSync(path.join(folder,'../剪辑七站.html'),fs.readFileSync(folder+'/page.html','utf8').replace('/*BUNDLE*/',()=> '/* Three.js\n'+license+'*/\n'+js.replaceAll('</script','<\\/script')))
