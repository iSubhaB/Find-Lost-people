import * as React from 'react';

import { BrowserRouter,Routes,Route } from 'react-router-dom';
import { Home_Page } from './Home_Page';
import { Lost_Entry } from './Lost_Entry';
import { Search_Missing } from './Search_Missing';
import { Donation } from './Donation';
import { Found_Entry } from './Found_Entry';

export const Rules= ()=>{

    return (
        <>
        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home_Page/>} ></Route>
            <Route path="/lostentry" element={<Lost_Entry/>}></Route>
            <Route path='/findentry' element={<Found_Entry/>}></Route>
            <Route path='/search_missing' element={<Search_Missing/>}></Route>
            <Route path="donate_us" element={<Donation/>}></Route>
        </Routes>
        </BrowserRouter>
        
        </>
    )
}