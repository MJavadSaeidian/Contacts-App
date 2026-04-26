import Contactitem from "./Contactitem"
import styles from './ContactList.module.css'

function ContactList({ Contacts, deletehandler }) {
  return (
    <>
      <div className={styles.container}>
        <h3>Contacts List</h3>
        {Contacts.length ? (<ul className={styles.contacts}>
          {Contacts.map((Contact) => (<Contactitem key={Contact.id} data={Contact} deletehandler={deletehandler} />))}
        </ul>) : <p className={styles.massage}>No Contacts Yet ! </p>}
      </div>
    </>
  )
}

export default ContactList