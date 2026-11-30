// ### 1️⃣ Types & Variables

type ItemID = number | string ;
type ItemCategory = "containing" | "electronics" | "books" | "personal" ;
enum ItemStatus { Lost , Found , Returned } 

// type annotation
let item_Name: string = "Laptop";

// type inference
let itemName = "Laptop";



//### 2️⃣ Interfaces & Objects

interface LostItem {
    id :  ItemID ,
    name : string,
    category : ItemCategory ,
    status : ItemStatus,
    description?:string,
    readonly reportedAt : string,
}

const lostItem1: LostItem = {
  id: 1,
  name: "Laptop",
  category: "electronics",
  status: ItemStatus.Lost,
  description: "HP laptop",
  reportedAt: "2026/9/10"
};
const lostItem2: LostItem = {
  id: "2",
  name: "Math Book",
  category: "books",
  status: ItemStatus.Found,
  reportedAt: "2026/10/12"
};

//### 3️⃣ Functions

function reportItem(name:string , category:ItemCategory,id: number|string) : LostItem {
        let lost : LostItem = {id,name,category,status: ItemStatus.Lost, reportedAt:"2026/11/30"};
        return lost ;
}



function findItem(items: LostItem[], id: number | string): LostItem | undefined {
    return items.find(item=>item.id === id);
} 


// ### 4️⃣ Arrays & Tuples


let reportedItems : LostItem[]=  [lostItem1,lostItem2];

let loctaion:[string,number] = ["Town",22];
console.log(loctaion); 

//### 5️⃣ Union Types & Type Narrowing

function handleID(id:unknown){
  
  if(id && typeof id === "number")
    findItem(reportedItems,id);
  else {
    findItem(reportedItems,Number(id));
  }

}



// ### 6️⃣ Generics


function wrapInResponse<T>(id : number|string,value:T){
      return findItem(reportedItems,id) ? value : undefined ;
}


// ### 7️⃣ Utility Types


let updateObj : Partial<LostItem> = {
  name: "Lenovo Laptop",
  status: ItemStatus.Found
}




// ### 8️⃣ Classes & Access Modifiers


class RescueTeam {
  
  readonly teamname: string ;
  private reportedItems: LostItem[] = [];

  constructor(name:string){
    this.teamname=name
  }

  addItem(item: LostItem){
    this.reportedItems.push(item);
  }

  display(){
    this.reportedItems.forEach(item => {
      console.log(item);
    });
  }


}