import { routes } from '../data/lead';

const RouteList = () => {
    return (
        <>
            {routes.map((b, index) => {
                return (
                    <div>
                        {index}-{b.name}-{b.grade}
                    </div>
                );
            })}
        </>
    );
};

export default RouteList;
