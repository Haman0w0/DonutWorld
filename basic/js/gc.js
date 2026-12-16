function gChange(){
	full_width = (Math.floor(window.innerWidth/x_size)-1)*x_size;
	full_height=full_width;
	var begin=randomInt(0,19);
	var k=begin;
	var color=true;
	var r=randomInt(100,255);
	var g=randomInt(100,255);
	var b=randomInt(0,255);
	for(iLoop=0;iLoop<(full_height/y_size)-1;iLoop++){  //<--y像素
		for(jLoop=0;jLoop<(full_width/x_size);jLoop++){ //<--x像素
			if(k>19){
				k=0;
				draw_image( jLoop*x_size, iLoop*y_size, imgarr[k],Math.floor(r-(r/((full_height/y_size)-2))*iLoop),Math.floor(g-(g/((full_width/x_size)-1))*jLoop),b);
				k=k+1;
			}
			else{
				draw_image( jLoop*x_size, iLoop*y_size, imgarr[k],Math.floor(r-(r/((full_height/y_size)-2))*iLoop),Math.floor(g-(g/((full_width/x_size)-1))*jLoop),b);
				k=k+1;
			}
		}
		/*if(begin+1>19){
			begin=-1;
		}
		k=begin+1+iLoop;*/
		begin=begin+1;
		if(begin>19){
			begin=0;
		}
		k=begin;
	}
}