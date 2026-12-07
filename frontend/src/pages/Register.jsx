import { registerSchema } from "../schema/registerSchema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Form, NavLink, useNavigation } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  useDocumentMetadata("Register", "Join LookSphere today! Create your account to start sharing photos, videos, and connecting with a vibrant community. Built by Pranav Shilu.", true);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "all",
  });

  const handleKeyDown = (e) => {
    if (e.key === " ") {
      const noSpaceFields = [
        "username",
        "email",
        "password",
        "confirmPassword",
      ];
      if (noSpaceFields.includes(e.target.name)) {
        e.preventDefault();
      }
    }

    if (e.key === "Enter" && e.target.tagName === "INPUT") {
      const form = e.currentTarget;
      const inputs = Array.from(
        form.querySelectorAll("input:not([type='hidden'])"),
      );
      const index = inputs.indexOf(e.target);

      if (index > -1 && index < inputs.length - 1) {
        e.preventDefault();
        // Only go to next input if current one has a value and no error
        const fieldName = e.target.name;
        if (e.target.value.trim() !== "" && !errors[fieldName]) {
          inputs[index + 1].focus();
        }
      }
    }
  };

  return (
    <section className="flex my-10 flex-col justify-center items-center px-4 w-full">
      <div className="card w-full max-w-md py-4 px-0 xsm:p-8 4xl:max-w-xl 4xl:p-14 4xl:rounded-2xl">
        <Form method="post" onKeyDown={handleKeyDown}>
          <div className="text-center">
            <h2 className="hero-text mx-auto text-2xl xsm:text-4xl 4xl:text-5xl font-extrabold mb-3 bg-linear-to-r from-(--primary-500) to-purple-500 bg-clip-text text-transparent">
              Create an account
            </h2>
            <p className="mb-8  text-sm xsm:text-base 4xl:text-xl ">
              Join LookSphere today
            </p>
          </div>

          <div className="input-group">
            <label
              htmlFor="username"
              className="input-label text-xs xsm:text-sm 4xl:text-lg"
            >
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="input-field text-sm xsm:text-base 4xl:text-xl 4xl:py-4 4xl:px-6 4xl:rounded-lg"
              autoComplete="username"
              {...register("username")}
            />
            {errors.username && (
              <p
                className="text-xs 4xl:text-base mt-1.5"
                style={{ color: "var(--status-error)" }}
              >
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="input-group">
            <label
              htmlFor="email"
              className="input-label text-xs xsm:text-sm 4xl:text-lg"
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input-field text-sm xsm:text-base 4xl:text-xl 4xl:py-4 4xl:px-6 4xl:rounded-lg"
              autoComplete="email"
              {...register("email")}
            />
            {errors.email && (
              <p
                className="text-xs 4xl:text-base mt-1.5"
                style={{ color: "var(--status-error)" }}
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="input-group">
            <label
              htmlFor="password"
              className="input-label text-xs xsm:text-sm 4xl:text-lg"
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input-field text-sm xsm:text-base 4xl:text-xl 4xl:py-4 4xl:px-6 4xl:rounded-lg"
                {...register("password")}
                style={{ paddingRight: "2.5rem" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p
                className="text-xs 4xl:text-base mt-1.5"
                style={{ color: "var(--status-error)" }}
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="input-group">
            <label
              htmlFor="confirmPassword"
              className="input-label text-xs xsm:text-sm 4xl:text-lg"
            >
              Confirm Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                className="input-field text-sm xsm:text-base 4xl:text-xl 4xl:py-4 4xl:px-6 4xl:rounded-lg"
                {...register("confirmPassword")}
                style={{ paddingRight: "2.5rem" }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                }}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                className="text-xs 4xl:text-base mt-1.5"
                style={{ color: "var(--status-error)" }}
              >
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="input-group mt-2">
            <button
              type="submit"
              className="btn btn-primary w-full py-2 px-4 xsm:py-2.5 4xl:py-4.5 4xl:text-xl 4xl:rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95 hover:scale-[1.02]"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? "Registering…" : "Register"}
            </button>
          </div>

          <p className="text-center mt-4 xsm:mt-6 text-xs xsm:text-sm 4xl:text-lg">
            Already registered?{" "}
            <NavLink to="/login" style={{ fontWeight: 500 }}>
              Login
            </NavLink>
          </p>
        </Form>
      </div>
    </section>
  );
}
