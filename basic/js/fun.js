function fun(){
	full_width = ((document.documentElement.scrollWidth/x_size)-1)*x_size;
	full_height = ((document.documentElement.scrollHeight/y_size))*y_size;
	for(iLoop=0;iLoop<(full_height/y_size);iLoop++){  //<--y像素
		for(jLoop=0;jLoop<(full_width/x_size);jLoop++){ //<--x像素
			draw_image( jLoop*x_size, iLoop*y_size, imgarr2[randomInt(0,19)],randomInt(0,255),randomInt(0,255),randomInt(0,255));	
		}	
	}
}