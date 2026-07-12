import React from 'react'
import { Link, useParams } from 'react-router';

function OrderPage() {

    const { username } = useParams();

  return (
    <div>
        <h1>OrderPage</h1>
        <p>Bienvenue {username}!</p>
        <Link to="/login">
             <button>Déconnexion</button>
        </Link>
    </div>
  )
}

export default OrderPage