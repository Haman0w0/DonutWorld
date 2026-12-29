var x_size=200;
var y_size=200;

var imgarr=['../image/donat1.webp','../image/donat2.webp','../image/donat3.webp','../image/donat4.webp','../image/donat5.webp','../image/donat6.webp','../image/donat7.webp','../image/donat8.webp','../image/donat9.webp','../image/donat10.webp','../image/donat11.webp','../image/donat12.webp','../image/donat13.webp','../image/donat14.webp','../image/donat15.webp','../image/donat16.webp','../image/donat17.webp','../image/donat18.webp','../image/donat19.webp','../image/donat20.webp'];
var imgarr2=['./image/donat1.webp','./image/donat2.webp','./image/donat3.webp','./image/donat4.webp','./image/donat5.webp','./image/donat6.webp','./image/donat7.webp','./image/donat8.webp','./image/donat9.webp','./image/donat10.webp','./image/donat11.webp','./image/donat12.webp','./image/donat13p.webp','./image/donat14.webp','./image/donat15.webp','./image/donat16.webp','./image/donat17.webp','./image/donat18.webp','./image/donat19.webp','./image/donat20.webp'];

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