function rep(){
	full_height = (Math.floor(window.innerWidth/x_size)-1)*x_size;
	full_width = full_height;
	var imgname=imgarr[randomInt(0,19)];
	var color=true;
	var r=randomInt(0,255);
	var g=randomInt(0,255);
	var b=randomInt(0,255);

	for(iLoop=0;iLoop<(full_height/y_size)-1;iLoop++){  //<--y像素
		for(jLoop=0;jLoop<(full_width/x_size);jLoop++){ //<--x像素
			if(color){
				draw_image( jLoop*x_size, iLoop*y_size,imgname,r,g,b);
				color=false;
			}
			else{
				draw_image( jLoop*x_size, iLoop*y_size,imgname,Math.abs(255-r),Math.abs(255-g),Math.abs(255-b));
				color=true;
			}
		}
		if((iLoop)%2==0){
			color=false;
		}
		else{
			color=true;
		}
	}
}

