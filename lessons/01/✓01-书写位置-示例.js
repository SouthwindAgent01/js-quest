// 外部脚本：和「内部脚本」的唯一区别，是代码放在了另一个文件里。
// 它被 index 页面通过 <script src="01-js-writing-places.js"></script> 引入。
console.log('这条消息来自外部文件 01-js-writing-places.js');
document.body.insertAdjacentHTML('beforeend', '<p>这段文字是外部 JS 加进来的。</p>');
