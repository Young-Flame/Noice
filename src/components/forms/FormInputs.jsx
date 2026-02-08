export const FormInput = ({ name, type, placeholder }) => {
    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 outline-none'
        />
    );
};