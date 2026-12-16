function tex(){
	var x_s=20;
	var y_s=20;
	full_width = (Math.floor(window.innerWidth/x_s)-1)*x_s;
	full_height=full_width;
	var h=(full_width/2)-(x_s/2);
	var k=(full_height/2)-(y_s/2);
	var radius=y_s;
	var begin=randomInt(1,19);
	var color=true;
	var r=randomInt(0,255);
	var g=randomInt(0,255);
	var b=randomInt(0,255);
	draw_color(0,0,full_width,full_height,0,0,0);
	for(i=10;i<30;i++){
		for(j=0;j<90+i;j++){
			/*if(begin>=19){
				begin=0;
			}*/
			var imgname=imgarr[begin];
			draw_image_nc(h+(radius*i*Math.cos((Math.PI/50+i)*j)),k+(radius*i*Math.sin((Math.PI/50+i)*j)),imgname,x_s,y_s);
			//begin=begin+1;
		}
	}
}

