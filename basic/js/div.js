function div(){
	var x_s=50;
	var y_s=50;
	full_width = (Math.floor(window.innerWidth/x_s)-1)*x_s;
	full_height= full_width*0.618;
	var h=0;
	var k=h;
	var radius=full_width*0.618;
	for(i=0;i<20;i++){
		imgname=imgarr[randomInt(1,19)];
		draw_image_nc(h,k,imgname,radius,radius);
		draw_color(h,k,radius,radius,randomInt(0,255),randomInt(0,255),randomInt(0,255));
		h=h+radius;
		radius=radius*0.618;
		imgname=imgarr[randomInt(1,19)];
		draw_image_nc(h,k,imgname,radius,radius);
		draw_color(h,k,radius,radius,randomInt(0,255),randomInt(0,255),randomInt(0,255));
		h=h+(radius-(radius*0.618));
		k=k+radius;
		radius=radius*0.618;
		imgname=imgarr[randomInt(1,19)];
		draw_image_nc(h,k,imgname,radius,radius);
		draw_color(h,k,radius,radius,randomInt(0,255),randomInt(0,255),randomInt(0,255));
		h=h-radius*0.618;
		k=k+(radius-radius*0.618);
		radius=radius*0.618;
		imgname=imgarr[randomInt(1,19)];
		draw_image_nc(h,k,imgname,radius,radius);
		draw_color(h,k,radius,radius,randomInt(0,255),randomInt(0,255),randomInt(0,255));
		k=k-radius*0.618;
		radius=radius*0.618;
	}
}

