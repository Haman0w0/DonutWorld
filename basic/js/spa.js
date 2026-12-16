function spa(){
	var x_s=100;
	var y_s=100;
	full_width = (Math.floor(window.innerWidth/x_s)-1)*x_s;
	full_height=full_width;
	var h=(full_width/2)-(x_s/2);
	var k=(full_height/2)-(y_s/2);
	var radius=y_s;
	var begin=randomInt(0,19);
	var color=true;
	var r=randomInt(0,255);
	var g=randomInt(0,255);
	var b=randomInt(0,255);
	draw_color(0,0,full_width,full_height,0,0,0);
	for(i=1;i<Math.floor(h);i++){
		for(j=0;j<1;j++){
			if(begin>19){
				begin=0;
			}
			var imgname=imgarr[begin];
			draw_image_nc(h+radius*i*0.24*Math.cos((Math.PI/5)*i),k+radius*i*0.24*Math.sin((Math.PI/5)*i),imgname,1+10*i,1+10*i);
			begin=begin+1;
		}
	}
}

