import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useItems } from "../../context/ItemContext";

// El mismo esquema que en ItemCreate
const characterSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(3, "Mínimo 3 caracteres")
    .max(50, "Máximo 50 caracteres"),

  avatar: z
    .string()
    .min(1, "La URL del avatar es requerida")
    .url("Debe ser una URL válida (https://...)"),

  gender: z.enum(["Hombre", "Mujer", "Otro"]),

  race: z.string().min(1, "La raza es requerida").min(2, "Mínimo 2 caracteres"),

  planet: z
    .string()
    .min(1, "El planeta es requerido")
    .min(2, "Mínimo 2 caracteres"),

  powerLevel: z.preprocess(
    (val) => Number(val) || 0,
    z
      .number()
      .min(0, "No puede ser negativo")
      .max(999999999, "Nivel de poder muy alto"),
  ),

  affiliation: z
    .string()
    .min(4, "Mínimo 4 caracteres")
    .min(1, "La afiliación es requerida"),

  description: z
    .string()
    .max(500, "Máximo 500 caracteres")
    .min(4, "Mínimo 4 caracteres")
    .optional()
    .or(z.literal("")),

  techniques: z.string().optional(),
  transformations: z.string().min(4, "Mínimo 4 caracteres").optional(),
  firstAppearance: z.string().min(4, "Mínimo 4 caracteres").optional(),

  isAlive: z.boolean(),
  isCanon: z.boolean(),
});

const ItemEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getItem, updateItem } = useItems();
  const [loadingData, setLoadingData] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(characterSchema),
  });

  // Cargar datos del personaje y rellenar el formulario
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getItem(id);
        // reset() carga los datos en el formulario
        reset({
          name: data.name || "",
          avatar: data.avatar || "",
          gender: data.gender || "Hombre",
          race: data.race || "",
          planet: data.planet || "",
          powerLevel: data.powerLevel || 0,
          affiliation: data.affiliation || "",
          description: data.description || "",
          techniques: Array.isArray(data.techniques)
            ? data.techniques.join(", ")
            : "",
          transformations: Array.isArray(data.transformations)
            ? data.transformations.join(", ")
            : "",
          firstAppearance: data.firstAppearance || "",
          isAlive: data.isAlive ?? true,
          isCanon: data.isCanon ?? true,
        });
      } catch (error) {
        console.error("Error al cargar personaje:", error);
        navigate("/items");
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, [id, getItem, reset, navigate]);

  const onSubmit = async (data) => {
    const characterData = {
      ...data,
      powerLevel: Number(data.powerLevel),
      techniques: data.techniques
        ? data.techniques
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t)
        : [],
      transformations: data.transformations
        ? data.transformations
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t)
        : [],
    };

    await updateItem(id, characterData);
    navigate(`/items/${id}`);
  };

  const inputClass = (fieldName) =>
    `w-full bg-gray-800 text-white rounded-lg px-4 py-2 border ${
      errors[fieldName] ? "border-red-500" : "border-gray-700"
    } focus:outline-none focus:border-yellow-500 transition-colors`;

  if (loadingData) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-gray-500">Cargando datos del personaje...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-yellow-400 mb-8">
        Editar personaje
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5"
      >
        {/* Nombre + Género */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nombre *</label>
            <input {...register("name")} className={inputClass("name")} />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Género</label>
            <select {...register("gender")} className={inputClass("gender")}>
              <option value="Hombre">Hombre</option>
              <option value="Mujer">Mujer</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
        </div>

        {/* Avatar */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Avatar (URL) *
          </label>
          <input {...register("avatar")} className={inputClass("avatar")} />
          {errors.avatar && (
            <p className="text-red-400 text-xs mt-1">{errors.avatar.message}</p>
          )}
        </div>

        {/* Raza + Planeta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Raza *</label>
            <input {...register("race")} className={inputClass("race")} />
            {errors.race && (
              <p className="text-red-400 text-xs mt-1">{errors.race.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Planeta *
            </label>
            <input {...register("planet")} className={inputClass("planet")} />
            {errors.planet && (
              <p className="text-red-400 text-xs mt-1">
                {errors.planet.message}
              </p>
            )}
          </div>
        </div>

        {/* Afiliación + Poder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Afiliación *
            </label>
            <input
              {...register("affiliation")}
              className={inputClass("affiliation")}
            />
            {errors.affiliation && (
              <p className="text-red-400 text-xs mt-1">
                {errors.affiliation.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Nivel de poder
            </label>
            <input
              type="number"
              {...register("powerLevel")}
              className={inputClass("powerLevel")}
            />
            {errors.powerLevel && (
              <p className="text-red-400 text-xs mt-1">
                {errors.powerLevel.message}
              </p>
            )}
          </div>
        </div>

        {/* Primera aparición */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Primera aparición
          </label>
          <input
            {...register("firstAppearance")}
            className={inputClass("firstAppearance")}
          />
          {errors.firstAppearance && (
              <p className="text-red-400 text-xs mt-1">
                {errors.firstAppearance.message}
              </p>
            )}
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Descripción
          </label>
          <textarea
            {...register("description")}
            rows="3"
            className={inputClass("description")}
          />
          {errors.description && (
            <p className="text-red-400 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Técnicas + Transformaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Técnicas (separadas por coma)
            </label>
            <input
              {...register("techniques")}
              className={inputClass("techniques")}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Transformaciones (separadas por coma)
            </label>
            <input
              {...register("transformations")}
              className={inputClass("transformations")}
            />
          </div>
        </div>

        {/* Checkboxes */}
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
            <input
              type="checkbox"
              {...register("isAlive")}
              className="rounded bg-gray-800 border-gray-700 text-yellow-600 focus:ring-yellow-500"
            />
            Está vivo
          </label>

          <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
            <input
              type="checkbox"
              {...register("isCanon")}
              className="rounded bg-gray-800 border-gray-700 text-yellow-600 focus:ring-yellow-500"
            />
            Es canónico
          </label>
        </div>

        {/* Botón submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-700 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-3 rounded-lg transition-colors"
        >
          {isSubmitting ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
    </div>
  );
};

export default ItemEdit;
