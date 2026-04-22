/* eslint-disable @typescript-eslint/no-explicit-any */

import './card.scss';
const Card = (props: any) => {
    const { id, name, type, ascentBy, image } = props;
    return (
        <div className='card'>
            <div className='card-left'>
                <img src={image} title='img' className='background-img'></img>
                <div className='rank'>#{id}</div>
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
