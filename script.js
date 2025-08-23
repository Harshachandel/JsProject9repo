
var arr = JSON.parse(localStorage.getItem('productList')) || []
let product_name = document.querySelector('#product_name')
let price = document.querySelector('#price')
let description = document.querySelector('#description')
let url = document.querySelector('#url')
let dropdown = document.querySelector('#dropdown')

view_details() // We call at here beacause Page load pe data dikhana 

document.querySelector('#blog').addEventListener('submit',(e)=>{
    e.preventDefault();

    var arr = JSON.parse(localStorage.getItem('productList')) || []
   
    const id = Date.now()
    // console.log(id);  
    
    const newProduct = {
        id ,
        product_name : product_name.value,
        price : price.value,
        url : url.value,
        description : description.value,
        dropdown : dropdown.value 
    }
    arr.push(newProduct)
    // console.log(newProduct);

    localStorage.setItem('productList',JSON.stringify(arr))

    document.querySelector('#blog').reset()
        view_details() // when we insert blog then it should be view data ADD hone par turant dikhe
// window.location.reload(); // It clears the console 

})



function view_details(){

        var arr = JSON.parse(localStorage.getItem('productList')) || []

        let  showProduct = '';

        arr.forEach((ele)=> {
            showProduct += `
           
        <div class="col-lg-4 ">
                    <div class="card shadow border-0 p-3">
                        <img src="${ele.url}" alt="" height="250px" style="object-fit:cover; object-position: center;">
                        <div class="card-body">
                            <h3 >${ele.product_name}</h3>
                            <ul style="list-style: none;">
                                <li class="ps-0 p-1"><b>Category :</b> ${ele.dropdown} </li>
                                <li class="ps-0 p-1"><b>Price :</b> ₹ ${ele.price} </li>
                                <li class="ps-0 p-1"><b>Description :</b> ${ele.description} </li>
                            </ul>
                            <div >
                            <button class="btn btn-info " onclick="addTOcart(${ele.id})" >Add to CART</button>
                        <button class="btn shadow" onclick="trans(${ele.id})"><i class="fa-solid fa-trash"></i></button></button>
                        <button class="btn shadow" onclick="edit(${ele.id})"><i class="fa-solid fa-pencil"></i></button></button>
                        
                            </div>
                        </div>
                    </div>
                </div>
            
            `
        });

         document.querySelector('#heading').style.display = "block";

        document.querySelector('#showProduct').innerHTML = showProduct
    }
    
  if(arr==null||arr.length==0){
        var result = 
        ` 
            <div class="card col-6 mx-auto p-5 my-5 shadow border-0 text-center text-danger display-6">
                No Item Found 
            </div>
         `
         document.querySelector('#heading').style.display = "none";
        document.querySelector('#showProduct').innerHTML = result;
  }else{
    view_details()
  }


  // Adding to Cart 

  function addTOcart(id){
    alert("Added to Your Cart Successfully !")  
    
    var arr = JSON.parse(localStorage.getItem('productList')) || []
    const cartList = JSON.parse(localStorage.getItem('cartList')) || []

    console.log("id  = "+id)
    const s_product = arr.find((ele)=>{
        return ele.id == id
    })

    // console.log("cartList = "+cartList);
    // console.log("s_product = "+s_product);
    // console.log({...s_product})

    const existCart = cartList.find((ele)=>{
        return ele.id == id 
    })

    console.log("existCart = "+existCart);
    
    if(existCart){
        existCart.count++

    }else{
        const newCart = {
            ...s_product, count:1
        }
        console.log(newCart)
        cartList.push(newCart)
    }

    localStorage.setItem('cartList',JSON.stringify(cartList))
    location.reload()

  }

  // Delete

  function trans(id){
        
        if(confirm("Do you want to delete this cart item")){
            var arr = JSON.parse(localStorage.getItem('productList')) || []
            
            const filterData = arr.filter((ele)=>{
                return ele.id !== id
            })
            
            localStorage.setItem('productList',JSON.stringify(filterData))
        }
        view_details()
        location.reload()
        
    }

 // Counting count 

    function counting(){
        const cartList = JSON.parse(localStorage.getItem('cartList')) || []

        const total_count = cartList.map((ele)=>{
            return ele.count
        })

        console.log("total count : "+total_count); //3,2

        //Suming count ex : 3+2 = 5

        const sum = total_count.reduce((acc,curr)=>{
            console.log(acc)
            console.log(curr)
            return acc + curr
        })

        console.log("The sum is : "+sum)

        document.querySelector('#counting_cart').innerHTML = sum

    }

    counting()

 // Edit Cart Item 

    function edit(id){
        var arr = JSON.parse(localStorage.getItem('productList')) || []

        document.querySelector('#update_btn').style.display = "block"
        document.querySelector('#update_btn').style.background = "orange"
        document.querySelector('#update_btn').style.border = "none"
        document.querySelector('#submit-btn').style.display = "none"
        document.querySelector('#GOTOcart').style.display = "none"

        const single_blog = arr.find((ele)=>{
            return ele.id === id
        })

        let product_name = document.querySelector('#product_name')
        let description = document.querySelector('#description')
        let url = document.querySelector('#url')
        let dropdown = document.querySelector('#dropdown')        
        let price = document.querySelector('#price')

        product_name.value = single_blog.product_name
        description.value = single_blog.description
        url.value = single_blog.url
        dropdown.value = single_blog.dropdown
        price.value = single_blog.price

        view_details()

        document.querySelector('#update_btn').addEventListener('click',(e)=>{
            e.preventDefault()

            const updateCart = {
                id,
                product_name : product_name.value,
                description : description.value,
                url : url.value,
                dropdown : dropdown.value,
                price : price.value
            }

            console.log(updateCart);

            const index = arr.findIndex((ele)=>{
                return ele.id === id
            })

            arr[index] = updateCart

            localStorage.setItem('productList',JSON.stringify(arr))
            view_details()
            location.reload()
            document.querySelector('#blog').reset()

            const cartList = JSON.parse(localStorage.getItem('cartList')) || []
            
    localStorage.setItem('cartList',JSON.stringify(cartList))
            
        })

    }


