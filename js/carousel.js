

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(image,title,uri){
        this.image = image;
        this.title = title;
        this.uri = uri;
    }
      
    static Start(arr){
           
        if(arr && arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr=arr;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },2000);
        
            
        } 
        
        else {
          //  throw "Method Start need a Array Variable.";
          throw "O metodo star precisa receber um array válido.";
        }
    }

    static Next(){
        const carouselElement = document.getElementById ("carrossel");
        const titleElement = document.getElementById ("carrossel-title");

        if (!consoleElement || titleElement){
            console.error ("elemento do carrossel não encontrado");
            return;

        }

        const item = Carousel._arr[Carousel._sequence];

        carouselElement.style.backgroundImage = ('url(img/${item.imagem})');
        carouselElement.style.backgroundPosition = "center";
        carouselElement.style.backgroundSize = "cover";
        carouselElement.style.transition = "background-imagem 0.5s ease-in-out"

        titleElement.innerHTML = '<a href= "${item.uri}"> ${item.title} </a>';


        
    }
};
