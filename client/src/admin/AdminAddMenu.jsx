import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../admin/AdminAddProduct.css";
import { LanguageContext } from "../i18n/LanguageProvider";
import API_URL from "../config/api";

const AdminAddMenu = () => {
    const [form, setForm] = useState({
        menu_name: "",
    });
    const [image, setImage] = useState(false);

    const navigate = useNavigate();
    const { t } = useContext(LanguageContext);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = { ...form, menu_image: image };

        await fetch(`${API_URL}/menu`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        navigate("/admin/menu");
    };

    return (
        <div className="add-product-container">
            <h2>{t("admin.addMenu") || "Add Menu"}</h2>

            <form className="add-product-form" onSubmit={handleSubmit}>
                <div className="add-img-upload flex-col">
                    <p>{t("admin.uploadImage")}</p>
                    <label htmlFor="menu_image">
                        <div className="upload-box">
                            {image ? (
                                <img src={image} alt="Preview" className="preview-img" />
                            ) : (
                                <div className="upload-placeholder">
                                    <span>＋</span>
                                    <p>{t("admin.clickToUpload")}</p>
                                </div>
                            )}
                        </div>
                    </label>
                    <input
                        onChange={handleImageChange}
                        type="file"
                        id="menu_image"
                        hidden
                        required
                    />
                </div>

                <input
                    name="menu_name"
                    placeholder={t("admin.placeholder.menuName")}
                    onChange={handleChange}
                    required
                />

                <button type="submit">{t("admin.addButton") || "Add"}</button>
            </form>
        </div>
    );
};

export default AdminAddMenu;
