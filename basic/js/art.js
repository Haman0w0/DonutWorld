function art() {
	full_height = (Math.floor(window.innerWidth / x_size) - 1) * x_size;
	full_width = full_height;
	var n = randomInt(0,2);
	var imgtype = [ 3, 9, 14];
	var color = true;
	var r = randomInt( 0, 255);
	var g = randomInt( 0, 255);
	var b = randomInt( 0, 255);
	for(iLoop = 0; iLoop < (full_width / x_size); iLoop++) {  //<--x像素
		var num = imgtype[n];
		for(jLoop = 0; jLoop < (full_height / y_size) - 1; jLoop++) { //<--y像素
			var imgname = imgarr[num];
			if(color) {
				draw_image( iLoop * x_size, jLoop * y_size, imgname, r, g, b);
				color = false;
			}
			else {
				draw_image( iLoop * x_size, jLoop * y_size, imgname, r, g, b);
				color = true;
			}
			num = num + 1;
		}
		if((iLoop % 2) == 0) {
			color = false;
		}
		else {
			color = true;
		}
		if(n >= 2) {
			n = 0;
		}
		else {
			n = n + 1;
		}
	}
}

