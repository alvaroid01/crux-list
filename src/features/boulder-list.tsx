import Card from '../components/common/card/card';
import { boulders } from '../data/boulder';

const BoulderList = () => {
    return (
        <>
            {boulders.map((b, index) => {
                return (
                    <Card id={index} name={b.name} type={'boulder'} ascentBy={b.repeat} location={b.fa} image={''} />
                );
                /*  <div>
                        {index}-{b.name}-{b.grade}
                    </div> */
            })}
        </>
    );
};

export default BoulderList;
