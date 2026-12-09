import { watch } from 'node:fs';
import { spawn } from 'node:child_process';

// The local preview is a static server. Publish the reader and its derived
// images together after edits, including saves that arrive during a build.
let timer, building = false, pending = false;
function rebuild() {
  if (building) return;
  pending = false;
  building = true;
  const job = spawn(process.execPath, ['build.mjs'], { stdio: 'inherit' });
  job.on('exit', code => {
    building = false;
    console.log(code === 0 ? '项目内容和封面已更新' : '构建失败，请检查上方的错误');
    if (pending) schedule();
  });
}
function schedule() {
  pending = true;
  clearTimeout(timer);
  timer = setTimeout(rebuild, 350);
}

for (const dir of ['cases', 'assets', 'scripts', 'src']) {
  watch(dir, { recursive: true }, schedule);
}
watch('.', { recursive: false }, (_, name) => {
  if (name && name !== 'portfolio-single.html' && /\.(html|css|js|mjs)$/.test(name)) schedule();
});
rebuild();
