import { boulders } from '../data/boulder';

const BoulderList = () => {
    return (
        <>
            {boulders.map((b, index) => {
                return (
                    <div>
                        {index}-{b.name}-{b.grade}
                    </div>
                );
            })}
        </>
    );
};

export default BoulderList;
