function emi(){
	var x_s=100;
	var y_s=100;
	full_width = (Math.floor(window.innerWidth/x_s)-1)*x_s;
	full_height=full_width;
	var h=(full_width/2)-(x_s/2);
	var k=(full_height/2)-(y_s/2);
	var radius=y_s;
	var imgname=imgarr[randomInt(0,19)];
	var color=true;
	var r=randomInt(0,255);
	var g=randomInt(0,255);
	var b=randomInt(0,255);
	draw_color(0,0,full_width,full_height,r,g,b);
	for(i=1;i<Math.floor(h/x_s)+10;i++){
		for(j=0;j<12;j++){
			draw_image_nc(h+radius*i*Math.cos((Math.PI/6)*j),k+radius*i*Math.sin((Math.PI/6)*j),imgname,x_s,y_s);
		}
	}
}

