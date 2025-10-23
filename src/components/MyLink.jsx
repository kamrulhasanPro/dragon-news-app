import React, { Children } from 'react';
import { NavLink } from 'react-router';

const MyLink = ({className, to ,children}) => {
    const defaultStyle = `${className} text-lg text-info`

    return (
        <li>
            <NavLink to={to} className={({isActive}) => isActive ? `${defaultStyle} text-secondary` : defaultStyle}>{children}</NavLink>
        </li>
    );
};

export default MyLink;