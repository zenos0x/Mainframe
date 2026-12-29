// lets the hub open a lesson or continue learning inside this track
window.addEventListener('message',function(e){var d=e.data||{};try{if(d.type==='open'&&typeof openTopic==='function')openTopic(d.id);else if(d.type==='continue'&&typeof continueLearning==='function')continueLearning();}catch(err){}});
