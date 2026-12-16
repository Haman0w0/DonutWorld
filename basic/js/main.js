var x_size=200;
var y_size=200;

var imgarr=['../image/donat1.png','../image/donat2.png','../image/donat3.png','../image/donat4.png','../image/donat5.png','../image/donat6.png','../image/donat7.png','../image/donat8.png','../image/donat9.png','../image/donat10.png','../image/donat11.png','../image/donat12.png','../image/donat13.png','../image/donat14.png','../image/donat15.png','../image/donat16.png','../image/donat17.png','../image/donat18.png','../image/donat19.png','../image/donat20.png'];
var imgarr2=['./image/donat1.png','./image/donat2.png','./image/donat3.png','./image/donat4.png','./image/donat5.png','./image/donat6.png','./image/donat7.png','./image/donat8.png','./image/donat9.png','./image/donat10.png','./image/donat11.png','./image/donat12.png','./image/donat13p.png','./image/donat14.png','./image/donat15.png','./image/donat16.png','./image/donat17.png','./image/donat18.png','./image/donat19.png','./image/donat20.png'];

window.onresize = function(){
	randomInt();
	draw_color();
	draw_image();
	draw_image_nc();
}

window.onload = function(){
	randomInt();
	draw_color();
	draw_image();
	draw_image_nc();
}

function randomInt(from,to){	// 返回随機的 [from, to] 之間的整数(包括from，也包括to)
	return parseInt(Math.random()*(to-from+1)+from);
}

function draw_color(x,y,xp,yp,r,g,b){
	var c = document.getElementById("myCanvas");
	var ctx = c.getContext("2d");
	ctx.fillStyle="rgb("+r+","+g+","+b+")";
	ctx.fillRect(x,y,xp,yp);
}

function draw_image(x,y,filename,r,g,b){
	var c = document.getElementById("myCanvas");
	var ctx = c.getContext("2d");
	var img2=new Image();
	img2.src=filename;
	img2.onload = function(){
		ctx.fillStyle="rgb("+r+","+g+","+b+")";
		ctx.fillRect(x,y,x_size,y_size);
		ctx.drawImage(img2, x, y, x_size, y_size);  //j*x像素; i*y像素; x像素; y像素
	}
}

function draw_image_nc(x,y,filename,x_s,y_s){
	var c = document.getElementById("myCanvas");
	var ctx = c.getContext("2d");
	var img2=new Image();
	img2.src=filename;
	img2.onload = function(){
		ctx.drawImage(img2,x,y,x_s,y_s);
	}
}