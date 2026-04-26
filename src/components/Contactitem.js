import styles from './Contactitem.module.css'

function Contactitem({data: {id,firstname,lastname,email,phone}, deletehandler}) {

    return (
        <li className={styles.item}>
            <p>{firstname} {lastname}</p>
            <p><span>📩</span>{email}</p>
            <p><span>📞</span>{phone}</p>
            <button onClick={()=> deletehandler(id)}>🗑️</button>
        </li>
    )
}

export default Contactitem