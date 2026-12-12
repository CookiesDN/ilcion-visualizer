/* js/menu.js
 * Main menu.
 */

const showMenu=()=>$('mm').classList.remove('off'),hideMenu=()=>$('mm').classList.add('off');

$('mbp').onclick=()=>{hideMenu();if(buf){if(!src||pos()>=buf.duration-.05)start(0);resumeAudio()}else{flash('IMPORT STEMS TO BEGIN');$('fi').click()}};

$('mbs').onclick=()=>{hideMenu();$('set').hidden=false};

$('mnb').onclick=showMenu;

$('smm').onclick=()=>{$('set').hidden=true;showMenu()};
