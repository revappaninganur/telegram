const {telegraf} =require('telegraf');
const dotenv=require('dotenv');
dotenv.config();
const bot=new Telegraf( process.env.key);
bot.start(function(ctx){
    ctx.reply("hi im a bot");
})
bot.command('location',function(ctx){
    ctx.replywithlocation(15.3692,75.1217)
})
bot.command('demo',function(ctx){
    ctx.replywithphoto("https://tse3.mm.bing.net/th/id/OIP.qgFhYLZEa_K0UYOihYod_gHaEK?cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3");
})
bot.launch();