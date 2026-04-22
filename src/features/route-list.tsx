import Card from '../components/common/card/card';
import { routes } from '../data/lead';

const RouteList = () => {
    return (
        <>
            {routes.map((b, index) => {
                return (
                    <Card id={index} name={b.name} type={'boulder'} ascentBy={b.repeat} location={b.fa} image={''} />
                );
            })}
        </>
    );
};

export default RouteList;
