function dns(){
	var x_s=100;
	var y_s=100;
	full_width = (Math.floor(window.innerWidth/x_s)-1)*x_s;
	full_height=(Math.floor(window.innerWidth/y_s))*y_s;
	var h=(full_width/4)-(x_s/2);
	var k=(full_height/3)-(y_s/2);
	var hp=((full_width/4)*3)-(x_s/2);
	var kp=k;
	var radius=y_s;
	var imgname=imgarr[randomInt(0,19)];
	while(true){
		var imgname2=imgarr[randomInt(0,19)];
		if(imgname!=imgname2){
			break;
		}
	}
	var luck=randomInt(1,2);
	var r=randomInt(0,255);
	var g=randomInt(0,255);
	var b=randomInt(0,255);
	while(true){
		var r1=randomInt(0,255);
		var g1=randomInt(0,255);
		var b1=randomInt(0,255);
		if(r!=r1&&g!=g1&&b!=b1){
			break;
		}
	}
	draw_color(0,0,full_width/2,full_height,r,g,b);
	draw_color(full_width/2,0,full_width,full_height,r1,g1,b1);
	if(luck==randomInt(1,2)){
		for(i=1;i<2;i++){
			for(j=0;j<8;j++){
				draw_image_nc(h+radius*i*3*Math.cos((Math.PI/4)*j),k+radius*i*3*Math.sin((Math.PI/4)*j),imgname,x_s,y_s);
				draw_image_nc(hp+radius*i*Math.cos((Math.PI/4)*j),kp+radius*i*Math.sin((Math.PI/4)*j),imgname2,x_s,y_s);
			}
		}
	}else{
		for(i=1;i<2;i++){
			for(j=0;j<8;j++){
				draw_image_nc(h+radius*i*Math.cos((Math.PI/4)*j),k+radius*i*Math.sin((Math.PI/4)*j),imgname,x_s,y_s);
				draw_image_nc(hp+radius*i*3*Math.cos((Math.PI/4)*j),kp+radius*i*3*Math.sin((Math.PI/4)*j),imgname2,x_s,y_s);
			}
		}
	}
}