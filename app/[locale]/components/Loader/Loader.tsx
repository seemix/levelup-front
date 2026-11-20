import css from './Loader.module.css';

type Props = {
    /** Centered inside the parent block instead of the whole viewport. */
    contained?: boolean;
};

export default function Loader({ contained = false }: Props) {
    return (
        <div className={`${css.loader_container} ${contained ? css.loader_contained : ''}`}>
            <div className={css.loader_spin}></div>
            <div className={css.loader}></div>
        </div>
    );
}
