function sfy(){
	full_width = (Math.floor(window.innerWidth/x_size)-1)*x_size;
	full_height=full_width;
	var k,l,m,n;
	k=randomInt(0,19);
	while(true){
		l=randomInt(0,19);
		if(k!=l){
			break;
		}
	}
	m=randomInt(0,Math.floor(full_height/y_size)-1);
	n=randomInt(0,Math.floor(full_width/x_size)-1);
	var color=true;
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
	for(iLoop=0;iLoop<(full_height/y_size);iLoop++){  //<--y像素
		for(jLoop=0;jLoop<(full_width/x_size);jLoop++){ //<--x像素
			if(iLoop==m&&jLoop==n){
				draw_image( jLoop*x_size, iLoop*y_size, imgarr[l],Math.abs(255-r),Math.abs(255-g),Math.abs(255-b));
			}else{
				draw_image( jLoop*x_size, iLoop*y_size, imgarr[k],r,g,b);
			}
		}	
	}
}