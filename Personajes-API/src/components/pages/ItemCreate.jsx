import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useItems } from "../../context/ItemContext";

// 1 DEFINIR EL ESQUEMA DE VALIDACIÓN
const characterSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(3, "Mínimo 3 caracteres")
    .max(50, "Máximo 50 caracteres"),

  avatar: z
    .string()
    .min(1, "La URL del avatar es requerida")
    .url("Debe ser una URL válida"),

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
    /* .max(1000, "Máximo 1000 caracteres") */
    .min(5, "Mínimo 5 caracteres")
    .optional()
    .or(z.literal("")),

  techniques: z.string().optional(),
  transformations: z.string().optional(),
  firstAppearance: z.string().min(3, "Mínimo 3 caracteres").optional(),

  isAlive: z.boolean(),
  isCanon: z.boolean(),
});

const ItemCreate = () => {
  const navigate = useNavigate();
  const { createItem } = useItems();

  // 2 CONFIGURAR EL FORMULARIO
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(characterSchema),
    defaultValues: {
      name: "",
      avatar: "",
      gender: "Hombre",
      race: "",
      planet: "",
      powerLevel: 0,
      affiliation: "",
      description: "",
      techniques: "",
      transformations: "",
      firstAppearance: "",
      isAlive: true,
      isCanon: true,
    },
  });

  // 3 FUNCIÓN QUE SE EJECUTA AL ENVIAR (DATOS YA VALIDADOS)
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

    await createItem(characterData);
    navigate("/items");
  };

  // 4 CLASE REUTILIZABLE PARA INPUTS
  const inputClass = (fieldName) =>
    `w-full bg-gray-800 text-white rounded-lg px-4 py-2 border ${
      errors[fieldName] ? "border-red-500" : "border-gray-700"
    } focus:outline-none focus:border-yellow-500`;

  // 5 FORMULARIO CON REGISTER
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-yellow-400 mb-8">
        Nuevo personaje
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5"
      >
        {/* Fila: Nombre + Género */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nombre *</label>
            <input
              {...register("name")}
              className={inputClass("name")}
              placeholder="Goku"
            />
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
          <input
            {...register("avatar")}
            className={inputClass("avatar")}
            placeholder="https://ejemplo.com/goku.jpg"
          />
          {errors.avatar && (
            <p className="text-red-400 text-xs mt-1">{errors.avatar.message}</p>
          )}
        </div>

        {/* Fila: Raza + Planeta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Raza *</label>
            <input
              {...register("race")}
              className={inputClass("race")}
              placeholder="Saiyajin"
            />
            {errors.race && (
              <p className="text-red-400 text-xs mt-1">{errors.race.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Planeta *
            </label>
            <input
              {...register("planet")}
              className={inputClass("planet")}
              placeholder="Vegeta"
            />
            {errors.planet && (
              <p className="text-red-400 text-xs mt-1">
                {errors.planet.message}
              </p>
            )}
          </div>
        </div>

        {/* Fila: Afiliación + Poder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Afiliación *
            </label>
            <input
              {...register("affiliation")}
              className={inputClass("affiliation")}
              placeholder="Guerrero Z"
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
            placeholder="Dragon Ball Z"
          />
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
            placeholder="Historia del personaje..."
          />
          {errors.description && (
            <p className="text-red-400 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Fila: Técnicas + Transformaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Técnicas (separadas por coma)
            </label>
            <input
              {...register("techniques")}
              className={inputClass("techniques")}
              placeholder="Kamehameha, Genkidama"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Transformaciones (separadas por coma)
            </label>
            <input
              {...register("transformations")}
              className={inputClass("transformations")}
              placeholder="Super Saiyajin, Ultra Instinto"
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
          className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 text-black font-bold py-3 rounded-lg transition-colors"
        >
          {isSubmitting ? "Creando..." : "Crear personaje"}
        </button>
      </form>
    </div>
  );
};

export default ItemCreate;
