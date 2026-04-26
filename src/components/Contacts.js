import React, { useState } from 'react'
import ContactList from './ContactList';
import {v4} from "uuid";
import styles from './Contacts.module.css'

function Contacts() {
    const [Contacts, setContacts] = useState([]);
    const [alert, setalert] = useState("");
    const [Contact, setContact] = useState({
        id:"",
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
    })


    const changehandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        // console.log({name,value});

        setContact((Contact) => ({ ...Contact, [name]: value }));

    }
    const addhandler = () => {
        if (!Contact.firstname || !Contact.lastname || !Contact.email || !Contact.phone) {
            setalert("please enter valid data!");
            return;
        }
        setalert("");
        const newcontacts ={...Contact, id: v4()}
        setContacts((Contacts) => [...Contacts, newcontacts])
        setContact({
            firstname: "",
            lastname: "",
            email: "",
            phone: "",
        })
        console.log(Contact)
    }

    const deletehandler = (id) => {
        const newcontacts = Contacts.filter((Contact) => Contact.id !== id) ;
        setContacts(newcontacts);
    }

    return (
       <div className={styles.container}>
            <div className= {styles.form}>
                <input placeholder='Name' name='firstname' type='text' onChange={changehandler} value={Contact.firstname}></input>
                <input placeholder='Last Name' name='lastname' type='text' onChange={changehandler} value={Contact.lastname}></input>
                <input placeholder='Email' name='email' type='email' onChange={changehandler} value={Contact.email}></input>
                <input placeholder='Phone' name='phone' type='number' onChange={changehandler} value={Contact.phone}></input>
                <button onClick={addhandler}>Add Contact</button>
            </div>
            <div className={styles.alert}>
                {alert && <p>{alert}</p>}
            </div>
            <ContactList Contacts={Contacts} deletehandler={deletehandler}/>
      </div>
)}

export default Contacts