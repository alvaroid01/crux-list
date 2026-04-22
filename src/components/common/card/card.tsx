/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import './card.scss';
const Card = (props: any) => {
    const { id, name, type, ascentBy, location, image } = props;
    return (
        <div className='card'>
            <div className='card-left'>
                <div className='background-img'>{image}</div>
                <div className='rank'>{id}</div>
            </div>
            <div className='card-middle'>
                <div className='type'>{type}</div>
                <div className='name'>{name}</div>
                <div className='ascentBy'>{ascentBy.length} ascents</div>
            </div>
            {/*   <div className='card-right'>
                <div className='name'>{name}</div>

                <div className='ascentBy'>{location}</div>
                <div className='ascentBy'>{type}</div>
            </div> */}
        </div>
    );
};

export default Card;
