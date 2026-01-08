
/*function List(){
    const fruits=[{id:1,name:"Orange",calories:150},
                {id:2,name:"Banana",calories:97},
                {id:3,name:"Watermelon",calories:50},
                {id:4,name:"Pineapple",calories:86},
                 {id:5,name:"Apple",calories:73}]
    //when we are working with List in react every Data should assigned with unique Key Ex-"id's" as follow
    //if we didn't provide unique keys, React might get confused and update the wrong Data
    //"&nbsp;" means "non-Breaking space"
    //fruits.sort((a,b) => a.name.localeCompare(b.name)) //Alphabetical Order
    //fruits.sort((a,b) => b.name.localeCompare(a.name)) //Reverse Alphabetical Order
    fruits.sort((a,b) => a.calories-b.calories) //sorting based on Calories - Numeric
    fruits.sort((a,b) => b.calories-a.calories) //Reverse Numeric
    const listItem=fruits.map(fruit => <li key={fruit.id}>{fruit.name} : &nbsp;<b>{fruit.calories}</b></li>)

    const lowCalFruits= fruits.filter(fruit => fruit.calories < 100)
    const lowCalList=lowCalFruits.map(lowCalFruit => <li key={lowCalFruit.id}>{lowCalFruit.name} : 
                                                        &nbsp;<b>{lowCalFruit.calories}</b></li>)
    return(
    <>
    <ol>{listItem}</ol>
    <ul>{lowCalList}</ul>
    </>
    );
}*/

//rendering List from App.jsx
import PropTypes from "prop-types";
import propTypes, { arrayOf } from "prop-types"
/*function List(props){
    const category=props.category;
    const itemList=props.items;
    const listItems=itemList.map(item => <li key={item.id}>{item.name} : &nbsp;<b>{item.calories}</b></li>)
    return(
        <>
            <h2 className="list-category">{category}</h2>
            <ol className="list-items">{listItems}</ol>
        </>
    )
}*/

//In format of ID: , Name: , Calories:
/*function List({items,category}){
    return(
        <div>
            <h1>{category}</h1>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        ID : {item.id}  Name : {item.name}  Calories : {item.calories}
                    </li>
                ))}
            </ul>
        </div>
    )
}
*/

//In tabular format
function List({items,category}){
    return(
        <div>
            <h1 className="list-category">{category} </h1>
            <table>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Name</td>
                        <td>Calories</td>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id }>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.calories}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}


//props for List
List.propTypes={
    category:PropTypes.string,
    item:PropTypes.arrayOf(PropTypes.shape({id:PropTypes.number,name:PropTypes.string,calories:PropTypes.number}))
};

List.defaultProps={
    category:"category",
    items:[],
};
export default List;