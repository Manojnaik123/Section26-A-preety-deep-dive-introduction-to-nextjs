'use client';

import { useRef, useState } from 'react';
import classes from './image-picker.module.css';
import Image from 'next/image'

export default function ImagePicker({ label, name }) {

    const [pickedImage, setPickedImage] = useState();

    const imageInput = useRef();
    
    function handleClick(){
        imageInput.current.click();
    }

    function handleImageChange(event){
        const file = event.target.files[0];
        // if some reason user didnt select the file then 
        if(!file){
            setPickedImage(null); // this is to make sure the preview is reset 
            return;
        }

        const fileReader = new FileReader();
        fileReader.onload = () => {
            setPickedImage(fileReader.result);
        };
        fileReader.readAsDataURL(file);
    }

    return <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {!pickedImage && <p>No image picked yet.</p>}
                {pickedImage && (
                    <Image src={pickedImage}
                    alt='the image selected by the user.'
                    fill
                />)}
            </div>
         {/* we could allow user to select multiple file using the multiple prop */}
            <input
                className={classes.input} // this will hide the image picker, we will use it but not show it because it dosent look nice. 
                type='file'
                id={name}
                accept='image/png, image/jpeg'
                name={name}
                // multiple 
                ref={imageInput}
                onChange={handleImageChange}
                required
            />
            <button className={classes.button} type='button' onClick={handleClick}> 
                Pick an image 
            </button>
        </div>
    </div>
}