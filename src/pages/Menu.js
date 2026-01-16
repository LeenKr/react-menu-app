import React from 'react';
import { MenuList } from '../helpers/MenuList';
import MenuItem from '../components/MenuItem';
import '../styles/Menu.css';

function Menu() {
  return (
    <div className='menu'>
      <h1 className='menuTitle'>Our Menu</h1>
      <div className='menuList'>{MenuList.map((menuItem, key) =>{ //to loop around every item in the menu and then create div for each one
        return (<MenuItem
           key={key}
          image={menuItem.image}
          name={menuItem.name} 
          price={menuItem.price}/>
        );
      } )}</div>

    </div>
  )
}

export default Menu
